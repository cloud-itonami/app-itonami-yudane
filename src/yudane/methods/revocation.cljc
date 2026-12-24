;; 委 yudane — consent withdrawal (AWAI-4186, G1/G3).
(ns yudane.methods.revocation
  "Consent withdrawal on the append-only intention ledger.

  A withdrawal names the capability the member takes back. It has two effects:

    * the offer stops at once: its verdict is :refused-withdrawn, its flex is 0 and it
      emits no claim, on this beat and on every later one;
    * each earlier transaction that recorded a consent under that capability gets a
      :superseded mark. The log is append-only, so the old datoms stay where they are;
      `active-consents` is the reader that honours the mark.

  Consenting again needs a new capability. The ledger holds only the SHA-256 of a
  capability, and nothing about a person or a reason."
  (:require [kotoba.lang.text :as str]
            [yudane.methods.kotoba :as k]))

(def ^:private offer-prefix "yudane-offer:")
(def ^:private withdrawal-prefix "yudane-withdrawal:")

(defn- offer-entity [id] (str offer-prefix id))

(defn- values
  "Values of attribute `a` in one transaction, as {entity value}."
  [tx a]
  (into {} (for [[_ e attr v] (get tx ":tx/datoms") :when (= attr a)] [e v])))

(defn capability-digest
  "Digest of a capability, or nil when there is none."
  [capability]
  (when-not (str/blank? (str capability)) (k/text-digest capability)))

(defn withdrawn-digests
  "Capability digests withdrawn anywhere in the ledger."
  [txs]
  (into #{} (mapcat #(vals (values % ":yudane.withdrawal/capability-digest"))) txs))

(defn withdrawal-tx? [tx]
  (boolean (seq (values tx ":yudane.withdrawal/capability-digest"))))

(defn apply-withdrawals
  "Mark every offer that carries a withdrawn capability, so that `analyze` refuses it."
  [offers digests]
  (mapv (fn [o] (if (contains? digests (capability-digest (:capability o)))
                  (assoc o :withdrawn true)
                  o))
        offers))

(defn capability-datoms
  "Which capability (as a digest) each offer came with, so that a later withdrawal finds
  the consent even when the offer is no longer in the input."
  [offers]
  (vec (for [o offers
             :let [d (capability-digest (:capability o))]
             :when d]
         (k/add (offer-entity (:id o)) ":yudane.offer/capability-digest" d))))

(defn- superseded-pairs
  "[tx-cid offer-entity] pairs already marked."
  [txs]
  (into #{} (mapcat (fn [tx]
                      (let [offers (values tx ":yudane.supersede/offer")]
                        (for [[e cid] (values tx ":yudane.supersede/tx")]
                          [cid (get offers e)]))))
        txs))

(defn- consents
  "[tx-cid offer-entity digest] for every consent ever recorded."
  [txs]
  (for [tx txs
        :let [digests (values tx ":yudane.offer/capability-digest")]
        [e verdict] (values tx ":yudane.obs/verdict")
        :when (= verdict ":consented")]
    [(get tx ":tx/cid") e (get digests e)]))

(defn withdrawal-datoms
  "Datoms for the withdrawals the ledger does not hold yet; empty when there are none.
  Consents recorded before the ledger kept digests are found through the offer that
  carries the capability now, or through the withdrawal's own :offer-id."
  [withdrawals offers txs]
  (doseq [w withdrawals]
    (when-not (and (string? (:capability w)) (capability-digest (:capability w)))
      (throw (ex-info "withdrawal without a capability" {:offer-id (:offer-id w)}))))
  (let [known (withdrawn-digests txs)
        marked (superseded-pairs txs)
        ids (reduce (fn [m w] (update m (capability-digest (:capability w)) (fnil conj #{}) (:offer-id w)))
                    (sorted-map) withdrawals)
        fresh (remove (comp known key) ids)
        recorded (vec (consents txs))]
    (vec
     (distinct
      (mapcat
       (fn [[digest offer-ids]]
         (let [w (str withdrawal-prefix digest)
               named (into #{} (map offer-entity)
                           (concat (remove nil? offer-ids)
                                   (for [o offers :when (= digest (capability-digest (:capability o)))]
                                     (:id o))))
               hit (for [[cid e d] recorded
                         :when (and (or (= d digest) (and (nil? d) (named e)))
                                    (not (marked [cid e])))]
                     [cid e])]
           (concat
            [(k/add w ":yudane.withdrawal/capability-digest" digest)
             (k/add w ":yudane/derived" true)]
            (mapcat (fn [e] [(k/add e ":yudane.obs/verdict" ":refused-withdrawn")
                             (k/add e ":yudane.obs/flex-kwh" 0.0)
                             (k/add e ":yudane.obs/route" ":refused")])
                    (sort (distinct (map second hit))))
            (mapcat (fn [[cid e]]
                      (let [s (str "yudane-supersede:" cid ":" e)]
                        [(k/add s ":yudane.supersede/tx" cid)
                         (k/add s ":yudane.supersede/offer" e)
                         (k/add s ":yudane.supersede/status" ":superseded")
                         (k/add s ":yudane.supersede/by" w)]))
                    hit))))
       fresh)))))

(defn active-consents
  "Offer entities whose consent stands: the last verdict is :consented and that record is
  not :superseded."
  [txs]
  (let [marked (superseded-pairs txs)
        latest (reduce (fn [m tx]
                         (reduce-kv (fn [m e v] (assoc m e [(get tx ":tx/cid") v]))
                                    m (values tx ":yudane.obs/verdict")))
                       {} txs)]
    (into (sorted-set)
          (for [[e [cid v]] latest
                :when (and (= v ":consented") (not (marked [cid e])))]
            e))))
