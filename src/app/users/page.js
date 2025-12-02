"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  Box,
  CircularProgress,
  Button,
} from "@mui/material";
import { useUsersStore } from "@/store/usersStore";
import Link from "next/link";

export default function UsersPage() {
  const {
    users,
    total,
    limit,
    skip,
    loading,
    error,
    fetchUsers,
    setSearchQuery,
    setSkip,
  } = useUsersStore();

  const [searchVal, setSearchVal] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers, skip, limit, searchVal]);

  const handleSearchChange = useCallback((e) => {
    setSearchVal(e.target.value);
    setSearchQuery(e.target.value);
  }, [setSearchQuery]);

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(skip / limit) + 1;

  const handlePageChange = (newPage) => {
    setSkip((newPage - 1) * limit);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Users List
      </Typography>

      <Box sx={{ mb: 2 }}>
        <TextField
          label="Search users"
          variant="outlined"
          value={searchVal}
          onChange={handleSearchChange}
          fullWidth
        />
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Gender</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Company</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>
                      <Link href={`/users/${user.id}`} passHref codemod="legacy">
                        <Button variant="text">{user.firstName} {user.lastName}</Button>
                      </Link>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.gender}</TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell>{user.company?.name || "-"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
            <Button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </Button>
            <Typography sx={{ mt: 1 }}>
              Page {currentPage} of {totalPages}
            </Typography>
            <Button
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </Button>
          </Box>
        </Paper>
      )}
    </Container>
  );
}
