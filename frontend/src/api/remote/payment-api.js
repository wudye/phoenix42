
import axios from 'axios';
const paymentApi = {
  submitSettlement: (settlement) => axios.post('/settlements', settlement),
  accomplishPayment: (id) => axios.patch(`/pay/${id}?state=PAYED`),
  cancelPayment: (id) => axios.patch(`/pay/${id}?state=CANCEL`)
};

export default paymentApi;