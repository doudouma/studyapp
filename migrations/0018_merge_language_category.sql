-- 合并 chinese / english 分类为 language（幂等，可重复执行）
UPDATE page SET category = 'language' WHERE category IN ('chinese', 'english');
