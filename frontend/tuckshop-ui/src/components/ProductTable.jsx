import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";
import { getUserRole } from "../utils/auth";

const ProductTable = ({ products, onEdit, onDelete, onAddToCart }) => {
  const role = getUserRole(); // "Admin" or "Customer"

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>R {product.price}</TableCell>
              <TableCell>{product.stockQuantity}</TableCell>

              <TableCell align="right">
                {/* ADMIN ACTIONS */}
                {role === "Admin" && (
                  <>
                    <Button
                      size="small"
                      onClick={() => onEdit(product)}
                    >
                      Edit
                    </Button>

                    <Button
                      size="small"
                      color="error"
                      onClick={() => onDelete(product)}
                    >
                      Delete
                    </Button>
                  </>
                )}

                {/* CUSTOMER ACTION */}
                {role === "Customer" && (
                  <Button
                    variant="contained"
                    size="small"
                    disabled={product.stockQuantity === 0}
                    onClick={() => onAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductTable;
