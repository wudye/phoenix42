import axios from 'axios';
import api from '../api.js';
import constants from './constants.js';

const authorizationApi = {
  // 登录（OAuth2密码模式）
  login: (username, password) =>
    axios.get('/token', {
      baseURL: '/oauth',
      params: {
        username,
        password: api.encrypt.defaultEncode(password),
        grant_type: constants.AUTH_GRANT_TYPE,
        client_id: constants.AUTH_CLIENT_ID,
        client_secret: constants.AUTH_CLIENT_SECRET
      }
    }),

  // 刷新令牌
  refresh: (refreshToken) =>
    axios.get('/token', {
      baseURL: '/oauth',
      params: {
        refresh_token: refreshToken,
        grant_type: constants.AUTH_REFRESH_TYPE,
        client_id: constants.AUTH_CLIENT_ID,
        client_secret: constants.AUTH_CLIENT_SECRET
      }
    })
};

export default authorizationApi;