import React from 'react';

const Shopping = ({ basketItems }) => {
  const totalAmount = basketItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="shopping-basket">
      <h2>Shopping Basket</h2>
      {basketItems.length === 0 ? (
        <p>Your basket is empty.</p>
      ) : (
        <table className="basket-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {basketItems.map((item, index) => (
              <tr key={index}>
                <td>
                  <img src={item.image} alt={item.title} width="40" />
                </td>
                <td>{item.title}</td>
                <td>${item.price}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="2"><strong>Total:</strong></td>
              <td><strong>${totalAmount.toFixed(2)}</strong></td>
            </tr>
          </tfoot>
        </table>
      )}
    </div>
  );
};

export default Shopping;
