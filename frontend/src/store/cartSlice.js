import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
      items: [],
  settlement: {
    purchase: {
      name: '',
      telephone: '',
      delivery: true,
      address: { province: '广东省', city: '广州市', area: '海珠区' },
      location: ''
    },
    items: []
  },
  payment: {
    code: -1,
    id: '',
    qrcode: '',
    expires: 0
  }
}

export const submitSettlement = createAsyncThunk(
  'cart/submitSettlement',
  async (_, { getState, dispatch }) => {
    const state = getState().cart;
    const settlement = {
      items: state.settlement.items.map(i => ({
        amount: i.amount,
        id: i.id
      })),
      purchase: state.settlement.purchase
    };
    try {
      const res = (await api.payment.submitSettlement(settlement)).data;
      res.expires += new Date().getTime();
      return res;
    } catch (e) {
      return { message: e.message };
    }
  }
);
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    adjustCartItems(state, action) {
      const product = action.payload;
      let item = state.items.find(item => item.id === product.id);
      if (item) {
        item.amount = Math.min(10, (item.amount + product.amount) || 0);
      } else {
        product.amount = Math.min(10, product.amount || 0);
        state.items.push({ ...product });
      }
    },
    addCartItem(state, action) {
      const product = action.payload;
      let item = state.items.find(i => i.id === product.id);
      if (item) {
        item.amount++;
      } else {
        state.items.push({ ...product, amount: 1 });
      }
    },
    removeCartItem(state, action) {
      const id = action.payload;
      state.items = state.items.filter(i => i.id !== id);
    },
    setupSettlementBill(state, action) {
      state.settlement = action.payload;
    },
    receivePayment(state, action) {
      state.payment = action.payload;
    },
    setupSettlementBillWithDefaultValue(state, action) {
      const { settlement, userAccount } = action.payload;
      const defaultPurchase = {
        name: userAccount.name,
        telephone: userAccount.telephone,
        delivery: true,
        address: { province: '广东省', city: '广州市', area: '海珠区' },
        location: userAccount.location
      };
      settlement.purchase = { ...defaultPurchase, ...(settlement.purchase || {}) };
      state.settlement = { ...state.settlement, ...settlement };
    }
  },
  extraReducers: builder => {
    builder.addCase(submitSettlement.fulfilled, (state, action) => {
      state.payment = action.payload;
    });
  }

})

export const {
  adjustCartItems,
  addCartItem,
  removeCartItem,
  setupSettlementBill,
  receivePayment,
  setupSettlementBillWithDefaultValue
} = cartSlice.actions;

export default cartSlice.reducer;