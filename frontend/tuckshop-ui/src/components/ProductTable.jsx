import React from "react";
import { Table, TableHead, TableBody, TableRow, TableCell, Button, Typography } from "@mui/material";
import { useCart } from "../context/CartContext";

const ProductTable = ({ products, onEdit, onDelete, onAddToCart, role }) => {
  const { cartItems } = useCart();

  const getQuantityInCart = (productId) => {
    const item = cartItems.find((i) => i.id === productId);
    return item ? item.quantity : 0;
  };

  const getStockColor = (qty) => {
    if (qty === 0) return "red";
    if (qty <= 5) return "orange";
    return "green";
  };

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Name</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Stock</TableCell>
          <TableCell align="center">Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {products.map((product) => {
          const qty = getQuantityInCart(product.id);
          const stockColor = getStockColor(product.stockQuantity);

          return (
            <TableRow key={product.id}>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.categoryName}</TableCell>
              <TableCell>R{product.price.toFixed(2)}</TableCell>
              <TableCell>
                <Typography color={stockColor}>
                  {product.stockQuantity === 0 ? "Out of Stock" : product.stockQuantity}
                </Typography>
              </TableCell>
              <TableCell align="center">
                {role === "Customer" && (
                  <Button
                    variant="contained"
                    onClick={() => onAddToCart(product)}
                    disabled={product.stockQuantity === 0 || qty >= product.stockQuantity}
                  >
                    Add to Cart {qty > 0 ? `(${qty})` : ""}
                  </Button>
                )}
                {role === "Admin" && (
                  <>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => onEdit(product)}
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => onDelete(product)}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default ProductTable;
