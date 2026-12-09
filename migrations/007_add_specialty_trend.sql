-- 得意なことに「トレンド」を追加（DLC2 どきどきデコレーションで追加。マホイップ(めちゃもり) など）
-- code は今ある得意なことの次の番号。同じ名前がすでにあれば何もしない
INSERT INTO master_code (class, code, label, value, created_at)
SELECT 'specialty',
       (SELECT COALESCE(MAX(code), 0) + 1 FROM master_code WHERE class = 'specialty'),
       'トレンド', 'trend', datetime('now')
WHERE NOT EXISTS (SELECT 1 FROM master_code WHERE class = 'specialty' AND label = 'トレンド');
