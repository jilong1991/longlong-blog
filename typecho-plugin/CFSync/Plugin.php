<?php

namespace TypechoPlugin\CFSync;

use Typecho\Plugin\PluginInterface;
use Typecho\Widget\Helper\Form;
use Typecho\Widget\Helper\Form\Element\Text;
use Widget\Options;

if (!defined('__TYPECHO_ROOT_DIR__')) {
    exit;
}

/**
 * 老站发文自动同步到新站（Cloudflare 博客）
 *
 * @package CFSync
 * @author LongBlog
 * @version 1.0
 * @link https://example.com
 */
class Plugin implements PluginInterface
{
    /**
     * 激活插件
     */
    public static function activate()
    {
        \Typecho\Plugin::factory('Widget\Contents\Post\Edit')->finishPublish = __CLASS__ . '::push';
        \Typecho\Plugin::factory('Widget\Contents\Post\Edit')->finishSave = __CLASS__ . '::push';
        return '1.0';
    }

    /**
     * 禁用插件
     */
    public static function deactivate()
    {
    }

    /**
     * 插件配置
     */
    public static function config(Form $form)
    {
        $endpoint = new Text(
            'endpoint',
            null,
            'https://your-site.example.com/hook/ingest',
            _t('同步接口地址'),
            _t('新站接收地址，一般不用改')
        );
        $form->addInput($endpoint);

        $token = new Text(
            'token',
            null,
            '',
            _t('同步密钥'),
            _t('必须和新站的 INGEST_TOKEN 完全一致')
        );
        $form->addInput($token);
    }

    /**
     * 个人配置
     */
    public static function personalConfig(Form $form)
    {
    }

    /**
     * 推送文章到新站
     *
     * @param array $contents 文章数据
     * @param \Widget\Contents\Post\Edit $class 当前编辑对象
     */
    public static function push($contents, $class)
    {
        try {
            $cfg = Options::alloc()->plugin('CFSync');
            if (empty($cfg->endpoint) || empty($cfg->token)) {
                return;
            }

            $title = isset($contents['title']) ? trim((string) $contents['title']) : '';
            if ($title === '') {
                return;
            }

            $text = isset($contents['text']) ? (string) $contents['text'] : '';
            $text = preg_replace('/^\s*<!--\s*markdown\s*-->/i', '', $text);

            $cat = isset($class->category) ? $class->category : '';
            if (is_array($cat)) {
                $cat = implode(',', $cat);
            }

            $created = isset($contents['created']) ? intval($contents['created']) : time();

            $data = array(
                'remoteId' => intval($class->cid),
                'title' => $title,
                'content' => $text,
                'createdAt' => date('c', $created),
                'category' => (string) $cat,
            );

            $ch = curl_init($cfg->endpoint);
            curl_setopt_array($ch, array(
                CURLOPT_POST => true,
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_TIMEOUT => 8,
                CURLOPT_CONNECTTIMEOUT => 4,
                CURLOPT_SSL_VERIFYPEER => false,
                CURLOPT_SSL_VERIFYHOST => 0,
                CURLOPT_HTTPHEADER => array(
                    'Content-Type: application/json',
                    'X-Sync-Token: ' . $cfg->token,
                ),
                CURLOPT_POSTFIELDS => json_encode($data, JSON_UNESCAPED_UNICODE),
            ));
            curl_exec($ch);
            curl_close($ch);
        } catch (\Throwable $e) {
            // 同步失败不能影响正常发文
        }
    }
}
