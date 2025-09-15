import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Avatar, Button, Popover, TextField, Box, Typography } from '@mui/material';
import { updateAccount, clearSession } from '../../store/userSlice'; // adjust path as needed
import { useNavigate } from 'react-router-dom';

const UserInformation = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [form, setForm] = useState({});
  const account = useSelector(state => state.user.account);
  const isAuthorized = useSelector(state => state.user.session?.access_token || false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Open popover
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setForm(account);
  };

  // Close popover
  const handleClose = () => {
    setAnchorEl(null);
  };

  // Handle form change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Update account info
  const handleUpdate = () => {
    dispatch(updateAccount(form));
    handleClose();
  };

  // Logout
  const handleLogout = () => {
    dispatch(clearSession());
    handleClose();
  };

  // Go to login if not authorized
  const handleUserStatus = () => {
    if (!isAuthorized) {
      navigate('/login');
    }
  };

  return (
    <Box>
      <Button
        onClick={handleClick}
        variant="contained"
        color={isAuthorized ? "primary" : "secondary"}
        sx={{ borderRadius: '50%', minWidth: 0, width: 40, height: 40, p: 0 }}
      >
        <Avatar src={account.avatar} alt={account.name} sx={{ width: 32, height: 32 }} />
      </Button>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Box className="container p-4 w-64 text-center">
          <a href="http://cn.gravatar.com/" target="_blank" rel="noopener noreferrer">
            <Avatar src={account.avatar} alt={account.name} sx={{ width: 64, height: 64, mx: 'auto' }} />
          </a>
          <Typography variant="subtitle1" className="block mt-2">{account.name}</Typography>
          <Box component="form" className="account_form pt-4">
            <TextField
              label="邮箱"
              name="email"
              value={form.email || ''}
              onChange={handleChange}
              size="small"
              fullWidth
              margin="dense"
            />
            <TextField
              label="手机"
              name="telephone"
              value={form.telephone || ''}
              onChange={handleChange}
              size="small"
              fullWidth
              margin="dense"
            />
            <TextField
              label="地址"
              name="location"
              value={form.location || ''}
              onChange={handleChange}
              size="small"
              fullWidth
              margin="dense"
            />
          </Box>
          <Box className="text-center my-2">
            <Button size="small" variant="outlined" color="primary" onClick={handleUpdate} sx={{ mr: 1 }}>
              更新信息
            </Button>
            <Button size="small" variant="outlined" color="error" onClick={handleLogout}>
              退出登录
            </Button>
          </Box>
        </Box>
      </Popover>
    </Box>
  );
};

export default UserInformation;