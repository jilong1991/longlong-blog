<!DOCTYPE html>
<html lang="zh-Hans-CN">
<head>
	<meta charset="utf-8" />
	<meta http-equiv="x-dns-prefetch-control" content="on" />
	<link rel="dns-prefetch" href="https://cdn.staticfile.org" />
	<link rel="dns-prefetch" href="https://fastly.jsdelivr.net" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<?php
	ob_start();
	$this->options->title();
	$__siteFull = trim(strip_tags(ob_get_clean()));
	$__siteParts = preg_split('/[\x{FF0C},]/u', $__siteFull, 2);
	$__siteShort = isset($__siteParts[0]) && trim($__siteParts[0]) !== '' ? trim($__siteParts[0]) : $__siteFull;
	?>
	<title>
		<?php if ($this->is('post') || $this->is('page')): ?>
		<?php $this->title(); ?>
		<?php else: ?>
		<?php $this->archiveTitle(array(
			'category'	=>	_t('分类 %s 下的文章'),
			'search'	=>	_t('包含关键字 %s 的文章'),
			'tag'		=>	_t('标签 %s 下的文章'),
			'author'	=>	_t('%s 发布的文章')
		), '', ' - '); ?><?php if ($this->_currentPage > 1) echo '第 ' . $this->_currentPage . ' 页 - '; ?><?php echo htmlspecialchars($__siteShort, ENT_QUOTES, 'UTF-8'); ?><?php if ($this->is('index') && !empty($this->options->summary)): ?> - <?php $this->options->summary(); ?><?php endif; ?>
		<?php endif; ?>
	</title>
	<?php $this->header(); ?>
	<?php
	if ($this->is('post')):
		ob_start(); $this->title(); $__ogT = trim(ob_get_clean());
		$__ogImg = '';
		try {
			$__db = Typecho_Db::get();
			$__row = $__db->fetchRow($__db->select('text')->from('table.contents')->where('cid = ?', $this->cid));
			$__txt = isset($__row['text']) ? $__row['text'] : '';
			if (preg_match('/data-src="([^"]+)"/i', $__txt, $__m)) { $__ogImg = $__m[1]; }
			elseif (preg_match('/<img[^>]+src="([^"]+)"/i', $__txt, $__m)) { $__ogImg = $__m[1]; }
		} catch (Exception $__e) {}
		if ($__ogImg && strpos($__ogImg, 'http') !== 0) { $__ogImg = 'https://lq520.cn' . $__ogImg; }
?>
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="<?php echo htmlspecialchars($__siteShort, ENT_QUOTES, 'UTF-8'); ?>" />
	<meta property="og:title" content="<?php echo htmlspecialchars($__ogT, ENT_QUOTES, 'UTF-8'); ?>" />
	<meta property="og:url" content="<?php echo htmlspecialchars($this->permalink, ENT_QUOTES, 'UTF-8'); ?>" />
<?php if ($__ogImg): ?>	<meta property="og:image" content="<?php echo htmlspecialchars($__ogImg, ENT_QUOTES, 'UTF-8'); ?>" />
	<meta itemprop="image" content="<?php echo htmlspecialchars($__ogImg, ENT_QUOTES, 'UTF-8'); ?>" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="<?php echo htmlspecialchars($__ogImg, ENT_QUOTES, 'UTF-8'); ?>" />
<?php endif; ?>	<?php endif; ?>
	<?php if ($this->options->favicon): ?>
	<link href="<?php $this->options->favicon(); ?>" rel="shortcut icon" />
	<?php else: ?>
	<link href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/images/icon.ico" rel="shortcut icon" />
	<?php endif; ?>
	<link rel="stylesheet" href="/localcdn/cdn.staticfile.org/font-awesome/6.4.0/css/all.min.css" />
	<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/css/main.min.css" />
	<?php if ($this->options->themeColor == '0'): ?>
	<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/css/gray.min.css" />
	<?php elseif ($this->options->themeColor == '1'): ?>
	<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/css/white.min.css" />
	<?php elseif ($this->options->themeColor == '2'): ?>
	<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/css/black.min.css" />
	<?php elseif ($this->options->themeColor == '3'): ?>
	<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/css/green.min.css" />
	<?php else: ?>
	<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/css/gray.min.css" />
	<?php endif; ?>
	<link rel="stylesheet" href="/localcdn/cdn.staticfile.org/bootstrap/4.6.2/css/bootstrap.min.css" />
	<link rel="stylesheet" href="/localcdn/cdn.staticfile.org/fancybox/3.5.7/jquery.fancybox.min.css" />
<link rel="stylesheet" href="/localcdn/cdn.staticfile.org/nprogress/0.2.0/nprogress.min.css" />
	<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/npm/owo@1.0.2/dist/OwO.min.css" />

		<script type="text/javascript" src="/localcdn/cdn.staticfile.org/jquery/3.6.4/jquery.min.js"></script>
	<script type="text/javascript" src="/localcdn/cdn.staticfile.org/popper.js/1.16.1/umd/popper.min.js"></script>
	<script type="text/javascript" src="/localcdn/cdn.staticfile.org/bootstrap/4.6.2/js/bootstrap.min.js"></script>
	<script type="text/javascript" src="/localcdn/cdn.staticfile.org/fancybox/3.5.7/jquery.fancybox.min.js"></script>
	<script type="text/javascript" src="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/js/jQuery.scrollLoad.min.js"></script>
	<script type="text/javascript" src="/localcdn/cdn.staticfile.org/jquery.pjax/2.0.1/jquery.pjax.min.js"></script>
	<script type="text/javascript" src="/localcdn/fastly.jsdelivr.net/npm/owo@1.0.2/dist/OwO.min.js"></script>
	<script type="text/javascript" src="/localcdn/fastly.jsdelivr.net/npm/console-ban@5.0.0/dist/console-ban.min.js"></script>
	<style>
		@media (max-width: 576px) {
			.navbar-brand { white-space: normal; max-width: calc(100% - 60px); flex-wrap: wrap; }
			.site-name { font-size: 16px !important; line-height: 1.45; margin-left: 8px; }
			.navbar-brand .user-avatar { width: 34px; height: 34px; flex: 0 0 auto; }
			.navbar>.container, .navbar>.container-fluid { flex-wrap: nowrap; }
		}
	
		.post-detail .post-info { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; }
		.search-toggle { display: none; }
		.search-pop { display: none; }

		/* 桌面端：主副标题同行显示，保留原来的逗号 */
		@media (min-width: 992px) {
			.navbar .site-name { display: inline; }
			.navbar .site-name .site-name-main { display: inline; }
			.navbar .site-name .site-name-sub { display: inline; font-size: inherit !important; color: inherit !important; }
			.navbar .site-name .site-name-sub::before { content: "，"; }
		}

		/* 移动端：汉堡按钮在右上角，菜单整宽展开、居中（老站原有排版） */
		@media (max-width: 991.98px) {
			.navbar { position: relative; flex-wrap: wrap !important; }
			.navbar > a:first-child {
				flex: 1 1 auto !important;
				min-width: 0;
				max-width: calc(100% - 126px);
				display: block;
			}
			.navbar .navbar-brand {
				width: 100% !important;
				max-width: none !important;
				flex-wrap: nowrap !important;
				align-items: center;
				margin-right: 0;
			}
			.navbar .navbar-brand .user-avatar {
				width: 44px !important;
				height: 44px !important;
				flex: 0 0 44px;
			}
			.navbar .navbar-brand .site-name {
				min-width: 0;
				flex: 1 1 auto;
				margin-left: 11px !important;
				white-space: normal;
				display: flex;
				flex-direction: column;
				justify-content: center;
			}
			.navbar .navbar-brand .site-name .site-name-main {
				font-size: 25px !important;
				font-weight: bold;
				line-height: 1.2 !important;
				letter-spacing: .5px;
			}
			.navbar .navbar-brand .site-name .site-name-sub {
				font-size: 13.5px !important;
				font-weight: normal;
				line-height: 1.35 !important;
				color: #8b959d !important;
				margin-top: 3px;
				white-space: nowrap;
			}
			.navbar .navbar-toggler {
				position: absolute;
				top: 24px;
				right: 24px;
				width: 42px;
				height: 42px;
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 0 !important;
				border: none !important;
				background: transparent !important;
				box-shadow: none !important;
			}
			.navbar .navbar-toggler:focus { outline: 2px solid #64b587; outline-offset: 2px; }
			.navbar .navbar-toggler i { font-size: 22px !important; line-height: 1; }
			.navbar .navbar-collapse { flex-basis: 100%; width: 100%; margin-top: 26px; }
			.search-in-menu { display: none !important; }
			.hide-inner { display: none !important; }
			.navbar.navbar-inner { display: none !important; }
			.navbar-inner ~ .post-container .post-detail { margin-top: 0 !important; padding: 20px 22px 30px !important; border-radius: 0 !important; }
			.navbar-inner ~ .post-container .post-detail .post-title { padding-top: 0 !important; }
			.navbar-inner ~ .post-container .post-detail .post-title { text-align: left !important; padding-left: 0 !important; padding-right: 0 !important; }
			.navbar-inner ~ .post-container .post-info { text-align: left !important; }
			.navbar-inner ~ .post-container .post-title { font-size: 21px !important; line-height: 1.5 !important; font-weight: bold; padding-bottom: 12px !important; letter-spacing: .2px; text-wrap: wrap; }
			.navbar-inner ~ .post-container .post-info { font-size: 12.5px !important; padding-bottom: 8px !important; }
			.post-container .post-content p { font-size: 16px !important; line-height: 1.9 !important; margin-bottom: 20px !important; letter-spacing: .2px; }
			.post-container .post-content { font-size: 16px !important; line-height: 1.9 !important; }
			.post-container .post-content { margin-top: 14px !important; }
			.search-toggle {
				position: absolute;
				top: 24px;
				right: 74px;
				width: 42px;
				height: 42px;
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 0 !important;
				border: none !important;
				background: transparent !important;
				box-shadow: none !important;
				color: inherit;
			}
			.search-toggle i { font-size: 20px !important; line-height: 1; }
			.search-toggle:focus { outline: 2px solid #64b587; outline-offset: 2px; }
			.search-pop { flex: 0 0 100%; width: 100%; padding: 14px 0 4px; box-sizing: border-box; }
			.search-pop.on { display: block !important; }
			.search-pop form { position: relative; }
			.search-pop .search-input { width: 100%; padding: 10px 12px 10px 36px; font-size: 15px; box-sizing: border-box; }
		}
</style>
<script>
// 点放大镜按钮，展开 / 收起搜索框
document.addEventListener('click', function (e) {
	var btn = e.target.closest && e.target.closest('.search-toggle');
	if (!btn) return;
	var pop = document.getElementById('search-pop');
	if (!pop) return;
	e.preventDefault();
	var on = pop.classList.toggle('on');
	btn.setAttribute('aria-expanded', on ? 'true' : 'false');
	if (on) {
		var i = pop.querySelector('.search-input');
		if (i && i.focus) i.focus();
	}
}, true);

// 手机上点菜单项或点空白处，自动收起右上角菜单
document.addEventListener('click', function (e) {
	var panel = document.getElementById('navbarSupportedContent');
	if (!panel || !panel.classList.contains('show')) return;
	var t = document.querySelector('.navbar-toggler');
	var onToggler = e.target.closest && e.target.closest('.navbar-toggler');
	var inPanel = panel.contains(e.target);
	if (onToggler) return;
	if (inPanel) {
		if (e.target.closest('a')) {
			panel.classList.remove('show');
			if (t) t.setAttribute('aria-expanded', 'false');
		}
		return;
	}
	panel.classList.remove('show');
	if (t) t.setAttribute('aria-expanded', 'false');
}, true);
</script>
</head>
<body>
	<div class="main gt-bg-theme-color-first">
		<div class="main-content" id="pjax">
			<?php $__isPost = ($this->is('post') || $this->is('page')); ?>
			<nav class="navbar navbar-expand-lg<?php echo $__isPost ? ' navbar-inner' : ''; ?>">
				<?php $__isPost = ($this->is('post') || $this->is('page')); ?>
				<a class="<?php echo $__isPost ? 'hide-inner' : ''; ?>" href="<?php $this->options->siteUrl(); ?>">
					<div class="navbar-brand">
						<?php if ($this->options->logo): ?>
						<img class="user-avatar" src="<?php echo $this->options->logo; ?>?v=2" alt="头像" />
						<?php else: ?>
						<img class="user-avatar" src="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/images/avatar.png" alt="头像" />
						<?php endif; ?>
						<div class="site-name gt-c-content-color-first">
							<?php
								ob_start();
								$this->options->title();
								$__siteTitle = trim(strip_tags(ob_get_clean()));
								$__parts = preg_split('/[\x{FF0C},]/u', $__siteTitle, 2);
								if (!is_array($__parts) || count($__parts) < 1) { $__parts = array($__siteTitle); }
								$__main = isset($__parts[0]) ? trim($__parts[0]) : $__siteTitle;
								$__sub  = isset($__parts[1]) ? trim($__parts[1]) : '';
								if ($__main === '') { $__main = $__siteTitle; }
							?>
							<span class="site-name-main"><?php echo htmlspecialchars($__main, ENT_QUOTES, 'UTF-8'); ?></span>
							<?php if ($__sub !== ''): ?><span class="site-name-sub"><?php echo htmlspecialchars($__sub, ENT_QUOTES, 'UTF-8'); ?></span><?php endif; ?>
						</div>
					</div>
				</a>
				<button class="search-toggle<?php echo $__isPost ? ' hide-inner' : ''; ?>" type="button" aria-label="搜索文章" aria-controls="search-pop" aria-expanded="false">
					<i class="fas fa-search" aria-hidden="true"></i>
				</button>
				<button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"
					aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="导航菜单">
					<i class="fas fa-bars gt-c-content-color-first" style="font-size: 18px"></i>
				</button>
				<div class="collapse navbar-collapse" id="navbarSupportedContent">
					<div class="navbar-nav mr-auto" style="text-align: center">

						<div class="nav-item">
							<a href="<?php $this->options->siteUrl(); ?>" class="menu gt-a-link">🏠首页</a>
						</div>

						<div class="nav-item">
							<a href="/index.php/category/lls/" class="menu gt-a-link">🥇龙龙说</a>
						</div>


						<div class="nav-item">
							<a href="/index.php/category/haowen/" class="menu gt-a-link">📝好闻欣赏</a>
						</div>




						<div class="nav-item">
							<a href="/index.php/category/zhishi/" class="menu gt-a-link">📖知识分享</a>
						</div>




						<div class="nav-item">
							<a href="/index.php/category/tong/" class="menu gt-a-link">🌱潼言潼语</a>
						</div>




						<div class="nav-item">
							<a href="/index.php/category/suisuinian/" class="menu gt-a-link">📜碎碎念</a>
						</div>


						<?php $this->widget('Widget_Contents_Page_List')
							->parse('<div class="nav-item"><a href="{permalink}" class="menu gt-a-link">{title}</a></div>'); ?>
					</div>

					<div class="search-in-menu" style="text-align: center">
						<form id="gridea-search-form" style="position: relative" action="<?php $this->options->siteUrl(); ?>" role="search">
							<input type="text" id="s" name="s" class="search-input" autocomplete="off" name="search" placeholder="搜索文章" />
							<i class="fas fa-search gt-c-content-color-first" style="position: absolute; top: 9px; left: 10px;"></i>
						</form>
					</div>

				</div>

				<div class="search-pop" id="search-pop">
					<form style="position: relative" action="<?php $this->options->siteUrl(); ?>" role="search">
						<input type="text" name="s" class="search-input" autocomplete="off" placeholder="搜索文章，回车确认" />
						<i class="fas fa-search gt-c-content-color-first" style="position: absolute; top: 9px; left: 10px;"></i>
					</form>
				</div>
			</nav>
