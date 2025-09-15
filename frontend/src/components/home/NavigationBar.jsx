import React, { useState } from 'react';
import { AppBar, Toolbar, Menu, MenuItem, Button, Box, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import UserInformation from './UserInformation';

const menuLinks = [
  { label: '凤凰书社', to: '/' },
  { label: '购物车', to: '/cart' },
  { label: '商品库存', to: '/warehouse', adminOnly: true },
  { label: '留言板', to: '/comment' }
];

const infoLinks = [
  { label: 'Fenix？这是什么？', href: 'http://icyfenix.cn/introduction/about-the-fenix-project.html' },
  {
    label: '选择一种服务端',
    submenu: [
      { label: '单体架构 By SpringBoot', href: 'http://icyfenix.pub/architecture/monolithic-architecture/springboot-base-arch.html' },
      { label: '微服务架构 By SpringCloud', href: 'http://icyfenix.pub/architecture/microservices-architecture/springcloud-base-arch.html' },
      { label: '微服务架构 By Kubernetes', href: 'http://icyfenix.pub/architecture/microservices-architecture/kubernetes-base-arch.html' },
      { label: '无服务架构 By Knative', href: 'http://icyfenix.cn/architecture/serverless-architecture/serverless-arch-knative.html' }
    ]
  },
  {
    label: '真想买一本书？',
    submenu: [
      { label: '《深入理解Java虚拟机（第三版）》 @ 京东', href: 'https://item.jd.com/63246908517.html' },
      { label: '《智慧的疆界》 @ 京东', href: 'https://item.jd.com/34377092907.html' },
      { label: '《Java虚拟机规范（Java SE 7）》 @ 京东', href: 'https://item.jd.com/17021405508.html' },
      { label: '其他几本别买了，不推荐', href: '#' }
    ]
  }
];

const NavigationBar = ({ isAdministrator = true }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [submenu, setSubmenu] = useState([]);

  const handleMenuOpen = (event, submenuItems) => {
    setAnchorEl(event.currentTarget);
    setSubmenu(submenuItems);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSubmenu([]);
  };

  return (
    <AppBar position="static" className="bg-[#292A2D] h-[60px]">
      <Toolbar className="flex justify-between min-h-[60px]">
        {/* Left Logo */}
        <Box className="flex items-center">
          <img src="src/assets/logo-gray-light.png" alt="Logo" className="h-10 pl-5 cursor-pointer" />
        </Box>
        {/* Main Navigation */}
        <Box className="flex space-x-4">
          {menuLinks.map(link =>
            (!link.adminOnly || isAdministrator) ? (
              <Button
                key={link.label}
                component={Link}
                to={link.to}
                className="text-[#CCCCCC] hover:text-white"
                sx={{ textTransform: 'none', fontWeight: 'bold' }}
              >
                {link.label}
              </Button>
            ) : null
          )}
          {/* Info Dropdown */}
          <Button
            className="text-[#CCCCCC] hover:text-white"
            sx={{ textTransform: 'none', fontWeight: 'bold' }}
            onClick={e => handleMenuOpen(e, infoLinks)}
          >
            相关信息
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            MenuListProps={{ sx: { backgroundColor: '#292A2D', color: '#CCCCCC' } }}
          >
            {submenu.map((item, idx) =>
              item.submenu ? (
                <MenuItem key={idx}>
                  <Typography variant="subtitle2">{item.label}</Typography>
                  <Menu
                    anchorEl={anchorEl}
                    open={false}
                    onClose={handleMenuClose}
                  >
                    {item.submenu.map((sub, subIdx) => (
                      <MenuItem key={subIdx} component="a" href={sub.href} target="_blank">
                        {sub.label}
                      </MenuItem>
                    ))}
                  </Menu>
                </MenuItem>
              ) : (
                <MenuItem key={idx} component="a" href={item.href} target="_blank">
                  {item.label}
                </MenuItem>
              )
            )}
          </Menu>
        </Box>
        {/* Right User Info */}
        <Box className="flex items-center pr-4">
          <UserInformation />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavigationBar;