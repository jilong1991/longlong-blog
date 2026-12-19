<?php
/**
 * Simple + Echo = 💖
 * 
 * @package Simplecho
 * @author XiaoXi
 * @version 0.1.13
 * @link https://soraharu.com/
 */
if (!defined('__TYPECHO_ROOT_DIR__')) exit;

$this->need('header.php');
?>
<?php $_pinShown = array(); ?>

<div class="post-list-container">
	<div class="post-inner">

		<!--  文章置顶
		<span class="sticky-top-flag gt-bg-accent-color-first">置顶</span>
		-->
		<?php if ($this->is('index') && $this->_currentPage == 1): // 判断是否是首页 分页不输出 - 这段删了就是全站置顶 ?>
		<?php if ($this->options->sticky): $this->options->sticky(); // 输出后台设置的手动置顶 ?>
		<?php endif; ?>
		<?php if ($this->options->pinList): ?>
		<?php
		// ===== 序号置顶：每行 序号|文章ID  或  序号|标题关键词，序号越大越靠前 =====
		$_pinLines = preg_split('/\r\n|\r|\n/', trim((string)$this->options->pinList));
		$_pinItems = array();
		foreach ($_pinLines as $_line) {
			$_line = trim($_line);
			if ($_line === '' || strpos($_line, '|') === false) continue;
			$_parts = explode('|', $_line, 2);
			$_pinItems[] = array('sort' => intval(trim($_parts[0])), 'key' => trim($_parts[1]));
		}
		usort($_pinItems, function ($a, $b) {
			if ($a['sort'] == $b['sort']) return 0;
			return ($a['sort'] < $b['sort']) ? 1 : -1;
		});
		$_pinDb = \Typecho\Db::get();
		foreach ($_pinItems as $_it) {
			if ($_it['key'] === '') continue;
			$_sel = $_pinDb->select('cid', 'title', 'created', 'text')->from('table.contents')
				->where('type = ?', 'post')->where('status = ?', 'publish');
			if (ctype_digit($_it['key'])) {
				$_sel->where('cid = ?', intval($_it['key']));
			} else {
				$_sel->where('title LIKE ?', '%' . $_it['key'] . '%')->order('created', \Typecho\Db::SORT_DESC);
			}
			$_sel->limit(1);
			$_row = $_pinDb->fetchRow($_sel);
			if (!$_row) continue;
			$_cid = intval($_row['cid']);
			if (in_array($_cid, $_pinShown)) continue;
			$_pinShown[] = $_cid;
			$_ex = trim(preg_replace('/\s+/u', ' ', strip_tags((string)$_row['text'])));
			$_exFull = mb_strlen($_ex, 'UTF-8');
			$_ex = mb_substr($_ex, 0, 180, 'UTF-8') . ($_exFull > 180 ? '...' : '');
			$_link = $this->options->index . 'archives/' . $_cid . '/';
			$_catName = '';
			$_rel = $_pinDb->fetchRow($_pinDb->select('mid')->from('table.relationships')->where('cid = ?', $_cid)->limit(1));
			if ($_rel) {
				$_meta = $_pinDb->fetchRow($_pinDb->select('name')->from('table.metas')->where('mid = ?', intval($_rel['mid']))->where('type = ?', 'category')->limit(1));
				if ($_meta) $_catName = $_meta['name'];
			}
			$_date = date('Y-m-d', intval($_row['created']) + intval($this->options->timezone));
		?>
		<div class="post gt-bg-theme-color-second">
			<div class="post-left">
				<div>
					<a href="<?php echo htmlspecialchars($_link); ?>">
						<span class="sticky-top-flag gt-bg-accent-color-first">置顶</span>
						<span class="post-title gt-c-content-color-first"><?php echo htmlspecialchars($_row['title']); ?></span>
					</a>
				</div>
				<a href="<?php echo htmlspecialchars($_link); ?>">
					<div class="gt-post-content post-abstract gt-c-content-color-second">
						<p><?php echo htmlspecialchars($_ex); ?></p>
					</div>
				</a>
				<div class="post-info">
					<time class="post-time gt-c-content-color-first">
						发布于 · <?php echo $_date; ?> ·
					</time>
					<?php if ($_catName): ?># <?php echo htmlspecialchars($_catName); ?><?php endif; ?>
				</div>
			</div>
		</div>
		<?php } ?>
		<?php endif; ?>

		<?php endif; ?>

		<?php while ($this->next()): ?>
		<?php if (in_array(intval($this->cid), $_pinShown)) continue; ?>
		<div class="post gt-bg-theme-color-second">
			<div class="post-left">
				<div>
					<a href="<?php $this->permalink(); ?>">
						<span class="post-title gt-c-content-color-first"><?php $this->title(); ?></span>
					</a>
				</div>
				<a href="<?php $this->permalink(); ?>">
					<div class="gt-post-content post-abstract gt-c-content-color-second">
						<p><?php $this->excerpt('180', '...'); ?></p>
					</div>
				</a>
				<div class="post-info">
					<time class="post-time gt-c-content-color-first">
						发布于 · <?php $this->date(); ?> ·
					</time>

					<span aria-hidden="true">#</span> 
					<?php $this->category(' # ', true, 'none'); ?>
					<?php if (count($this->tags) > 0): ?>
					<span aria-hidden="true">#</span> 
					<?php $this->tags(' # ', true, 'none'); ?>
					<?php endif; ?>

					<!-- printTag($this); PHP 自定义标签样式 -->

				</div>
			</div>

			<?php if (hasImage($this) == 1): ?>
			<a href="<?php $this->permalink(); ?>" class="post-feature-image"
				style="background-image: url('<?php showThumbnail($this); ?>')">
			</a>
			<?php else: ?>
				<!-- 不存在 -->
			<?php endif; ?>

		</div>
		<?php endwhile; ?>

	</div>
</div>

<div class="pagination-container">

	<?php $this->pageLink('上一页'); ?>
	当前页码：<?php if ($this->_currentPage > 1) echo $this->_currentPage; else echo 1; ?>
	·
	总页码：<?php echo ceil($this->getTotal() / $this->parameter->pageSize); ?>
	<?php $this->pageLink('下一页', 'next'); ?>

</div>

<?php $this->need('footer.php'); ?>
