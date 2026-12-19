			<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>

			<div class="site-footer gt-c-content-color-first">
				<style>.post-cover{margin:6px 0 18px}.post-cover img{width:100%;height:auto;display:block;border-radius:12px}.visually-hidden{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}</style>
<div class="slogan gt-c-content-color-first"></div>
				<div class="social-container">

					<?php if ($this->options->socialHomepage): ?>
					<a href="<?php $this->options->socialHomepage(); ?>" target="_blank">
						<i class="fas fa-house gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialMastodon): ?>
					<!-- Mastodon rel="me" 属性用于验证域名身份 -->
					<a rel="me" href="<?php $this->options->socialMastodon(); ?>" target="_blank">
						<i class="fab fa-mastodon gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialTwitter): ?>
					<a href="<?php $this->options->socialTwitter(); ?>" target="_blank">
						<i class="fab fa-twitter gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialFacebook): ?>
					<a href="<?php $this->options->socialFacebook(); ?>" target="_blank">
						<i class="fab fa-facebook gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialWeibo): ?>
					<a href="<?php $this->options->socialWeibo(); ?>" target="_blank">
						<i class="fab fa-weibo gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialBilibili): ?>
					<a href="<?php $this->options->socialBilibili(); ?>" target="_blank">
						<i class="fab fa-bilibili gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialYouTube): ?>
					<a href="<?php $this->options->socialYouTube(); ?>" target="_blank">
						<i class="fab fa-youtube gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialGitHub): ?>
					<a href="<?php $this->options->socialGitHub(); ?>" target="_blank">
						<i class="fab fa-github gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialGitLab): ?>
					<a href="<?php $this->options->socialGitLab(); ?>" target="_blank">
						<i class="fab fa-gitlab gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialLinkedIn): ?>
					<a href="<?php $this->options->socialLinkedIn(); ?>" target="_blank">
						<i class="fab fa-linkedin gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialCoffee): ?>
					<a href="<?php $this->options->socialCoffee(); ?>" target="_blank">
						<i class="fas fa-coffee gt-c-content-color-first"></i>
					</a>
					<?php endif; ?>

					<?php if ($this->options->socialEMailTo): ?>
					<a href="<?php $this->options->socialEMailTo(); ?>" target="_blank">
						<span class="visually-hidden">邮件</span><i class="fas fa-envelope gt-c-content-color-first" aria-hidden="true"></i>
					</a>
					<?php endif; ?>
					<a href="/wechat-qr.png" target="_blank">
						<span class="visually-hidden">微信</span><i class="fab fa-weixin gt-c-content-color-first" aria-hidden="true"></i>
					</a>
					<a href="https://wpa.qq.com/msgrd?v=3&amp;uin=81993567&amp;site=qq&amp;menu=yes" target="_blank">
						<span class="visually-hidden">QQ</span><i class="fab fa-qq gt-c-content-color-first" aria-hidden="true"></i>
					</a>
					<a href="https://www.douyin.com/user/MS4wLjABAAAA6enmuEf7d81WgvbbRw5DT2wds3AHFWU7YHB4EtudD68" target="_blank">
						<span class="visually-hidden">抖音：视障龙龙</span><i class="fab fa-tiktok gt-c-content-color-first" aria-hidden="true"></i>
					</a>
					<a href="https://github.com/jilong1991" target="_blank">
						<span class="visually-hidden">GitHub</span><i class="fab fa-github gt-c-content-color-first" aria-hidden="true"></i>
					</a>

				</div>
								<p>联系 QQ、微信：81993567</p>
<div class="footer-info">
					<?php if ($this->options->ICPBeiAn): ?>
					<p><a href="https://beian.miit.gov.cn/" target="_blank" rel="nofollow"><?php $this->options->ICPBeiAn(); ?></a></p>
					<?php endif; ?>
					<?php if ($this->options->footerContent): $this->options->footerContent(); ?>
					<?php endif; ?>
					<p>&copy; 2022 - <?php date_default_timezone_set('Asia/Shanghai'); echo date('Y'); ?> &#40857;&#40857; &#29256;&#26435;&#25152;&#26377;</p>
				</div>
				<div>
				</div>
			</div>
			<?php if ($this->options->consolePanelBan === 'enable'): ?>
			<script>
				// default options
				ConsoleBan.init()
				// custom options
				ConsoleBan.init({
					redirect: '<?php $this->options->themeUrl("console.html"); ?>'
				})
			</script>
			<?php endif; ?>

			<script type="text/javascript" src="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/js/img-lazy.min.js"></script>
			<script type="text/javascript" src="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/js/moment.min.js?v=4"></script>
<script type="text/javascript">
$(function(){
  if(!window.NProgress) return;
  NProgress.configure({showSpinner:false,trickleSpeed:100});
  try{ NProgress.done(); }catch(e){}
  var npTimer=null;
  $(document).on('pjax:start', function(){
    clearTimeout(npTimer);
    npTimer=setTimeout(function(){ try{NProgress.done();}catch(e){} },2000);
  });
  $(document).on('pjax:end pjax:complete pjax:error pjax:timeout', function(){
    clearTimeout(npTimer); try{NProgress.done();}catch(e){}
  });
  $(window).on('load', function(){ try{NProgress.done();}catch(e){} });
  $(document).on('pjax:start', function(){ $('audio').each(function(){ try{this.pause(); this.currentTime=0;}catch(e){} }); });
});
</script>

			<script>
if(document.querySelector('.lang-mermaid')){var _ms=document.createElement('script');_ms.src='/localcdn/cdn.staticfile.org/mermaid/10.2.4/mermaid.min.js';_ms.onload=function(){mermaid.init({noteMargin:10},".lang-mermaid");};document.body.appendChild(_ms);}
</script>
<script type="text/javascript" src="/localcdn/cdn.staticfile.org/nprogress/0.2.0/nprogress.min.js"></script>
			<link rel="stylesheet" href="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/css/noticejs.min.css" />
			<link rel="stylesheet" href="/localcdn/cdn.staticfile.org/animate.css/3.5.2/animate.min.css" />
			<script type="text/javascript" src="/localcdn/fastly.jsdelivr.net/npm/notice.js@0.4.0/dist/notice.min.js"></script>
			
			<?php if (!empty($this->options->umamiUrl) && !empty($this->options->umamiId)): ?>
			<script async src="<?php $this->options->umamiUrl(); ?>" data-website-id="<?php $this->options->umamiId(); ?>" data-do-not-track="<?php $this->options->umamiDoNotTrack(); ?>"></script>
			<?php endif; ?>
			<?php if ($this->options->returnTop === 'enable'): ?>
			<script defer type="text/javascript" src="/localcdn/fastly.jsdelivr.net/gh/yanranxiaoxi/Simplecho@0.1.13/assets/js/lamu-leimu.min.js"></script>
			<?php endif; ?>
		</div>
	</div>
	<?php $this->footer(); ?>
<script type="text/javascript">
if(document.querySelector('pre')){
	var _h=document.createElement('script');
	_h.src='/localcdn/cdn.staticfile.org/highlight.js/11.7.0/highlight.min.js';
	_h.onload=function(){document.querySelectorAll('pre code').forEach(function(b){if(window.hljs){hljs.highlightElement?hljs.highlightElement(b):hljs.highlightBlock(b);}});};
	document.body.appendChild(_h);
}
</script>
<script type="text/javascript">
(function(){
  var imgs=document.querySelectorAll('.post-content img,.entry-content img,.content img,article img');
  for(var i=0;i<imgs.length;i++){
    var im=imgs[i], a=(im.getAttribute('alt')||'').trim();
    var isFile=/\.(jpg|jpeg|png|gif|webp|avif|bmp)$/i.test(a)||a===im.getAttribute('src');
    if(!a||isFile){
      var fig=im.parentNode, isCover=false;
      while(fig&&fig!==document.body){ if(fig.className&&(''+fig.className).indexOf('post-cover')>-1){isCover=true;break;} fig=fig.parentNode; }
      var h=document.querySelector('h1'), t=h?h.textContent.trim():'';
      im.setAttribute('alt', isCover ? ('文章封面图'+(t?'：'+t:'')) : '正文插图');
    }
  }
})();
</script>
<script src="/usr/themes/Simplecho-master/js/skip-heading.js?v=5"></script>
</body>
</html>
