;; 委 yudane — consent withdrawal: the negative controls of G1 (AWAI-4186).
(ns yudane.methods.test-revocation
  (:require [yudane.methods.yudane-edn :as ye]
            [yudane.methods.analyze :as a]
            [yudane.methods.autorun :as ar]
            [yudane.methods.claim :as c]
            [yudane.methods.kotoba :as k]
            [yudane.methods.revocation :as r]
            [kotoba.lang.text :as str]
            [clojure.java.io :as io]
            [clojure.test :refer [deftest is run-tests]]))

(def ^:private tmp "data/test-revocation.kotoba.edn")
(defn- clean! [] (let [f (io/file tmp)] (when (.exists f) (.delete f))))
(defn- offers [] (ye/offers "resources/yudane/kotoba/seed.edn"))
(def ^:private id "presence-wfh-01")
(def ^:private entity (str "yudane-offer:" id))
(def ^:private cap "cap:cohort-a:datom-transact@graph:yudane")
(def ^:private withdrawal {:type :withdrawal :capability cap})

(defn- beat [n offers & [withdrawals]]
  (ar/beat {:offers offers :withdrawals withdrawals :tx-id (str "b" n) :as-of (str "a" n) :log-path tmp}))
(defn- log [] (k/read-log tmp))
(defn- marks []
  (set (for [tx (log) [_ e attr v] (get tx ":tx/datoms") :when (= attr ":yudane.supersede/tx")]
         [v (subs e (- (count e) (count entity)))])))

(deftest withdrawal-stops-the-offer-in-the-same-beat
  (clean!)
  (let [before (beat 1 (offers))
        active (r/active-consents (log))
        after (beat 2 (offers) [withdrawal])]
    (is (= 4 (:consented before)))
    (is (contains? active entity))
    (is (= 3 (:consented after)))
    (is (= 1 (:withdrawn after)))
    (is (= 2600.0 (- (:flex-kwh before) (:flex-kwh after))) "its flex no longer crosses")
    (is (not (contains? (r/active-consents (log)) entity)))
    (is (= 3 (count (r/active-consents (log)))) "the other consents stand")
    (is (:ok (k/verify-chain tmp))))
  (clean!))

(deftest every-earlier-consent-is-superseded
  (clean!)
  (beat 1 (offers))
  (beat 2 (vec (butlast (offers))))
  (let [cids (map #(get % ":tx/cid") (log))]
    (beat 3 (offers) [withdrawal])
    (is (= 2 (count cids)))
    (is (= (set (map #(vector % entity) cids)) (marks)) "both records, and only this offer's"))
  (clean!))

(deftest withdrawal-is-recorded-before-the-offers-are-read
  ;; if the process dies after the first append, the ledger already says no.
  (clean!)
  (beat 1 (offers))
  (beat 2 (offers) [withdrawal])
  (let [upto (vec (take 2 (log)))]
    (is (r/withdrawal-tx? (last upto)))
    (is (not (contains? (r/active-consents upto) entity)))
    (is (= {":yudane.obs/verdict" ":refused-withdrawn" ":yudane.obs/flex-kwh" 0.0 ":yudane.obs/route" ":refused"}
           (into {} (for [[_ e attr v] (get (last upto) ":tx/datoms") :when (= e entity)] [attr v])))
        "a reader that knows nothing of :superseded sees the refusal too"))
  (clean!))

(deftest an-old-input-does-not-bring-the-consent-back
  (clean!)
  (beat 1 (offers))
  (beat 2 (offers) [withdrawal])
  (let [n (count (log))
        same (beat 3 (offers))
        repeated (beat 4 (offers) [withdrawal])
        changed (beat 5 (vec (butlast (offers))))]
    (is (= :no-change (:reason same)))
    (is (= :no-change (:reason repeated)) "a repeated withdrawal writes nothing")
    (is (:appended changed))
    (is (= (inc n) (count (log))))
    (is (= 3 (:consented changed)))
    (is (not (contains? (r/active-consents (log)) entity))))
  (clean!))

(deftest withdrawal-reaches-an-offer-that-left-the-input
  (clean!)
  (beat 1 (offers))
  (beat 2 (vec (remove #(= id (:id %)) (offers))) [withdrawal])
  (is (= 1 (count (marks))))
  (is (not (contains? (r/active-consents (log)) entity)))
  (clean!))

(deftest withdrawal-reaches-records-from-before-the-digests
  (clean!)
  (k/append-tx (k/make-tx (a/datoms (a/analyze (offers))) "old" "a0" "") tmp)
  (is (contains? (r/active-consents (log)) entity))
  (beat 1 (offers) [withdrawal])
  (is (= 1 (count (marks))))
  (clean!)
  (k/append-tx (k/make-tx (a/datoms (a/analyze (offers))) "old" "a0" "") tmp)
  (beat 1 [] [(assoc withdrawal :offer-id id)])
  (is (= 1 (count (marks))) "offer gone from the input: found by :offer-id")
  (is (not (contains? (r/active-consents (log)) entity)))
  (clean!))

(deftest a-new-capability-is-a-new-consent
  (clean!)
  (beat 1 (offers) [withdrawal])
  (let [renewed (mapv #(if (= id (:id %)) (assoc % :capability "cap:cohort-a:renewed") %) (offers))]
    (is (= 4 (:consented (beat 2 renewed))))
    (is (contains? (r/active-consents (log)) entity)))
  (clean!))

(deftest withdrawn-offer-emits-no-claim
  (clean!)
  (beat 1 (offers) [withdrawal])
  (let [claims (c/from-ledger (offers) (log))]
    (is (= 3 (count claims)))
    (is (not-any? #(= (str "yudane-" id) (:id %)) claims)))
  (is (= :refused-withdrawn (a/verdict (assoc (first (offers)) :withdrawn true))))
  (clean!))

(deftest a-withdrawal-without-a-capability-writes-nothing
  (clean!)
  (beat 1 (offers))
  (doseq [bad [{} {:capability nil} {:capability " "} {:capability 7} {:offer-id id}]]
    (is (thrown? Exception (beat 2 (offers) [withdrawal bad])) (pr-str bad)))
  (is (= 1 (count (log))))
  (clean!))

(deftest ledger-keeps-the-digest-not-the-capability
  (clean!)
  (beat 1 (offers) [withdrawal])
  (is (str/includes? (slurp tmp) (k/text-digest cap)))
  (is (not (str/includes? (slurp tmp) "cap:cohort")))
  (clean!))

(deftest main-reads-the-seed-and-its-withdrawals
  ;; the seed ships as namespaced rows; -main used to filter on bare :type and saw none.
  (clean!)
  (let [seed "data/test-revocation-seed.edn"]
    (spit seed (pr-str (conj (ye/load-edn "resources/yudane/kotoba/seed.edn")
                             {:db/id -9 :yudane.offer/type :withdrawal :yudane.offer/capability cap})))
    (let [out (with-out-str (ar/-main seed tmp))]
      (is (str/includes? out "offers=8 consented=3 withdrawn=1")))
    (.delete (io/file seed)))
  (clean!))

(deftest seed-rows-split-into-offers-and-withdrawals
  (is (= [withdrawal] (:withdrawals (ye/classify (conj (offers) withdrawal)))))
  (is (= 8 (count (:offers (ye/classify (conj (offers) withdrawal)))))))

#?(:clj
   (when (= *file* (System/getProperty "babashka.file"))
     (let [{:keys [fail error]} (run-tests 'yudane.methods.test-revocation)]
       (System/exit (if (zero? (+ fail error)) 0 1)))))
