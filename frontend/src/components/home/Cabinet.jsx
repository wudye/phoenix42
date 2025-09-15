import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, CardContent, CardHeader, Grid, Button, Snackbar, Avatar } from '@mui/material';
import { addFavorite, removeFavorite } from '../../store/productsSlice';
import { addCartItem, removeCartItem, setupSettlementBillWithDefaultValue } from '../../store/cartSlice';
import { useNavigate } from 'react-router-dom';
import api from '../../api/api.js'; // Adjust path as needed

const Cabinet = () => {
  const [books, setBooks] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', icon: '' });
  const favorite = useSelector(state => state.products.favorite);
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    api.warehouse.getAllProducts().then(res => setBooks(res.data));
  }, []);

  const isFavorite = id => favorite.includes(id);
  const isInCart = id => items.find(item => item.id === id);

  const updateFavorite = id => {
    isFavorite(id) ? dispatch(removeFavorite(id)) : dispatch(addFavorite(id));
    setSnackbar({ open: true, message: '恭喜你，已成功更新收藏夹', icon: '⭐' });
  };

  const updateCart = id => {
    isInCart(id)
      ? dispatch(removeCartItem(id))
      : dispatch(addCartItem({ ...books.find(i => i.id === id) }));
    setSnackbar({ open: true, message: '恭喜你，已成功更新购物车', icon: '🛒' });
  };

  const loadDetail = id => navigate(`/detail/${id}`);

  const goDirectSettlement = product => {
    const item = { ...product, amount: 1 };
    dispatch(setupSettlementBillWithDefaultValue({ items: [item] }));
    navigate('/settle');
  };

  const pureText = text => api.stringUtil.pureText(text);

  return (
    <Card className="box-card my-8 mx-auto max-w-7xl">
      <CardHeader
        title={<span className="font-bold text-lg">热销书籍</span>}
        className="header"
      />
      <CardContent>
        <Grid container spacing={2}>
          {books.map(book => (
            <Grid item xs={12} sm={6} md={3} key={book.id} className="book-container">
              <div>
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-[300px] h-[300px] object-cover cursor-pointer"
                  onClick={() => loadDetail(book.id)}
                />
                <div className="p-4">
                  <span className="font-bold text-red-600 text-lg block">￥ {book.price.toFixed(2)}</span>
                  <span className="font-semibold text-base block truncate py-1">{book.title}</span>
                  <span className="text-sm text-gray-500 block text-left line-clamp-2">{pureText(book.description)}</span>
                  <div className="pt-2 flex gap-2">
                    <Button variant="outlined" size="small" onClick={() => goDirectSettlement(book)}>
                      💰
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      color={isInCart(book.id) ? "success" : "primary"}
                      onClick={() => updateCart(book.id)}
                    >
                      {isInCart(book.id) ? "🛒" : "🛍️"}
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      color={isFavorite(book.id) ? "warning" : "primary"}
                      onClick={() => updateFavorite(book.id)}
                    >
                      {isFavorite(book.id) ? "⭐" : "☆"}
                    </Button>
                  </div>
                </div>
              </div>
            </Grid>
          ))}
        </Grid>
      </CardContent>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={`${snackbar.icon} ${snackbar.message}`}
      />
    </Card>
  );
};

export default Cabinet;