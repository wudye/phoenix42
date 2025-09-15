import React from 'react';
import { Grid, Box, Typography, Divider } from '@mui/material';
import {QRCodeSVG} from 'qrcode.react';

const qrcodeOptions = {
  value: "http://weixin.qq.com/r/tEz07EbEQRs_rQKP9xmm",
  size: 150,
  bgColor: "#292A2D",
  fgColor: "#eee",
  level: "Q",
  includeMargin: true
};

const iconStyle = "w-8 h-8 inline-block mx-1";

const Copyright = () => (
  <Box className="bg-neutral-900 text-white text-xs p-5">
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={3}>
        <Typography variant="h6" className="font-bold text-xs">版权信息</Typography>
        <a rel="license" href="http://creativecommons.org/licenses/by/4.0/">
          <img src="/assets/cc-logo.png" alt="CC Logo" style={{ height: 45 }} />
        </a>
        <span>
          本作品采用
          <a rel="license" href="http://creativecommons.org/licenses/by/4.0/" className="text-white underline">知识共享署名 4.0 国际许可协议</a>
          进行许可。
          <br /><br />
          您可以自由地：
          <ul className="list-disc pl-5">
            <li>共享 — 在任何媒介上以任何形式复制、发行本作品</li>
            <li>演绎 — 修改、转换或以本作品为基础进行二次创作</li>
          </ul>
          只要您遵守许可协议条款中署名、非商业性使用、相同方式共享的条件，许可人就无法收回您的这些权利。
        </span>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Typography variant="h6" className="font-bold text-xs">社区与帮助</Typography>
        <ul className="list-disc pl-5">
          <li><a href="" className="text-white underline">更新日志</a></li>
          <li><a href="https://icyfenix.cn/exploration/projects" className="text-white underline">在GitHub网站上获取源码</a></li>
          <li><a href="https://icyfenix.cn" className="text-white underline">关于Fenix's Project</a></li>
          <li><a href="" className="text-white underline">在Gitter.im上在线讨论</a></li>
        </ul>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Typography variant="h6" className="font-bold text-xs">程序资源</Typography>
        <span>
          Fenix's BookStore前端部分基于以下开源组件和免费资源构建：
        </span>
        <ul className="list-disc pl-5">
          <li><a href="https://cn.vuejs.org/" className="text-white underline">Vue.js</a><br />渐进式JavaScript框架</li>
          <li><a href="https://element.eleme.cn/#/zh-CN" className="text-white underline">Element</a><br />基于Vue 2.0的桌面端组件库</li>
          <li><a href="https://github.com/axios/axios" className="text-white underline">Axios</a><br />Promise based HTTP client</li>
          <li><a href="http://mockjs.com/" className="text-white underline">Mock.js</a><br />生成随机数据，拦截 Ajax 请求</li>
          <li><a href="https://www.designevo.com/cn" className="text-white underline">DesignEvo</a><br />logo设计软件</li>
        </ul>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Typography variant="h6" className="font-bold text-xs">支持作者</Typography>
        <span>可扫描以下二维码在微信公众号上关注更新文章：</span>
        <QRCodeSVG {...qrcodeOptions} />
        <span>在微信、微博、GitHub网站上关注、点赞亦是对作者的支持：</span>
        <ul className="contact_icons list-none p-0">
          <li className="inline-block mx-1">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img src="/assets/icons/weixin.png" alt="Weixin" className={iconStyle} />
            </a>
          </li>
          <li className="inline-block mx-1">
            <a href="https://weibo.com/icyfenix" target="_blank" rel="noopener noreferrer">
              <img src="/assets/icons/weibo.png" alt="Weibo" className={iconStyle} />
            </a>
          </li>
          <li className="inline-block mx-1">
            <a href="https://github.com/fenixsoft" target="_blank" rel="noopener noreferrer">
              <img src="/assets/icons/github.png" alt="GitHub" className={iconStyle} />
            </a>
          </li>
        </ul>
      </Grid>
    </Grid>
    <Divider className="my-4" />
    <Box className="text-center">
      Copyright © 2020 网站备案信息：
      <a href="http://beian.miit.gov.cn" className="text-white underline">粤ICP备18088957号-1</a>
    </Box>
  </Box>
);

export default Copyright;