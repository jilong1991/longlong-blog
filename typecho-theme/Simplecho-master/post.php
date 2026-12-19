<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>

<?php $this->need('header.php'); ?>

<div class="post-container">
	<div class="post-detail gt-bg-theme-color-second">
		<article class="gt-post-content">
			<?php if (!empty($this->title)): ?>
			<h2 class="post-title"><?php $this->title(); ?></h2>
			<?php else: ?>
			<br />
			<?php endif; ?>
			<div class="post-info">
				<span class="post-author">作者：龙龙</span>
				<time class="post-time gt-c-content-color-first"><?php $this->date(); ?></time>

				<span class="post-cat"><span aria-hidden="true" class="hash">#</span> <?php $this->category(' # ', true, 'none'); ?></span>
				<?php if (count($this->tags) > 0): ?>
				<span class="post-cat"><span aria-hidden="true" class="hash">#</span> <?php $this->tags(' # ', true, 'none'); ?></span>
				<?php endif; ?>

			</div>
<?php if ($this->fields->audio): ?>
			<div class="post-audio" style="margin: 0 0 22px;">
				<audio id="postAudio" src="<?php echo htmlspecialchars($this->fields->audio); ?>" controls preload="metadata" playsinline style="width: 100%;"></audio>
			</div>
			<?php endif; ?>
			<div class="post-content">
				<?php parseContent($this); ?>
			</div>
		</article>
	</div>

	<div class="post-detail pl" id="plsx">
		<?php $this->need('comments.php'); ?>
	</div>
	
	<div class="next-post">
		<div class="gt-c-content-color-first" style="margin-bottom: 24px;">下一篇</div>
		<div id="thePrevTitle" class="post-title gt-a-link">
			<?php $this->thePrev('%s', '没有了'); ?>
		</div>
	</div>
</div>

<!-- 解决 Typecho BUG：无标题文章的“下一篇文章”无法点击（标签长度为“0”） -->
<script type="text/javascript">
document.getElementById('thePrevTitle').innerHTML = document.getElementById('thePrevTitle').innerHTML.replace('></a>', '>无标题文章</a>');
</script>

<?php $this->need('footer.php'); ?>
