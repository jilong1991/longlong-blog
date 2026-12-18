-- ============================================
-- 无障碍博客 · 数据库初始化脚本（Cloudflare D1）
-- 执行方式：
--   npx wrangler d1 execute <数据库名> --remote --file=schema.sql
-- ============================================

-- 文章表
CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  excerpt TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'published',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  category_id INTEGER,
  remote_id INTEGER          -- 同步到老站后的文章 ID
);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);

-- 分类表
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  sort INTEGER DEFAULT 0,
  icon TEXT DEFAULT ''
);

INSERT OR IGNORE INTO categories (name, slug, sort, icon) VALUES
 ('随笔','suibi',1,'🥇'),
 ('好闻欣赏','haowenxinshang',2,'📝'),
 ('知识分享','zhishifenxiang',3,'📖'),
 ('潼言潼语','tongyantongyu',4,'🌱'),
 ('碎碎念','suisuinian',5,'📜'),
 ('关于我','guanyuwo',6,'💓');

-- 站点设置（后台密码等）
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

-- 评论表
CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  url TEXT,
  content TEXT NOT NULL,
  status TEXT DEFAULT 'approved',
  created_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_comments_post ON comments(post_id);
