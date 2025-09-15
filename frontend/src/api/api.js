// src/api/index.js
import axios from 'axios';
import constants from './remote/constants.js';
import warehouse from './remote/warehouse-api';
import option from './local/option-api';
import encrypt from './local/encrypt-api.js';
import auth from './remote/authorization-api';
import account from './remote/account-api';
import payment from './remote/payment-api';
import stringUtil from './local/string-api';

// Set default HTTP parameters
axios.defaults.timeout = constants.REMOTE_TIMEOUT;
axios.defaults.baseURL = constants.REMOTE_BASE_URL;

// Request interceptor: attach JWT token if available
axios.interceptors.request.use(config => {
  if (config.baseURL !== constants.AUTH_BASE_URL) {
    if (option.isSessionAvailable()) {
      config.headers = {
        ...config.headers,
        Authorization: `${constants.AUTH_TOKEN_TYPE}${option.getSession().access_token}`
      };
    }
  }
  return config;
}, error => Promise.reject(error));

// Response interceptor: handle non-200 codes and errors
axios.interceptors.response.use(res => {
  if (res.data && res.data.code && res.data.code !== 0) {
    return Promise.reject(Error(res.data.message));
  } else {
    return Promise.resolve(res);
  }
}, error => {
  console.error('Remote service request failed:', error);
  const res = error.response;
  if (res && res.data) {
    console.error(res.data);
    if (res.data.error && res.data.error_description) {
      const message = `HTTP Code:${res.status}, Info:[${res.data.error}] ${res.data.error_description}`;
      return Promise.reject(Error(message));
    } else if (res.data.code && res.data.message) {
      return Promise.reject(Error(res.data.message));
    } else if (res.data.error && res.data.message) {
      const message = `HTTP Code:${res.status}, Info:[${res.data.error}] ${res.data.message}`;
      return Promise.reject(Error(message));
    }
  }
  return Promise.reject(error);
});

const api = {
  constants,
  warehouse,
  account,
  auth,
  payment,
  option,
  encrypt,
  stringUtil
};

export default api;