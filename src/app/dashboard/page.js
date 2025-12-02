"use client";

import useRequireAuth from "@/lib/requireAuth";
import {
    Typography,
    Box,
    Grid,
    Paper,
    Button,
    CircularProgress,
} from "@mui/material";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function DashboardPage() {
    const isAuthenticated = useRequireAuth();
    const [stats, setStats] = useState({ users: null, products: null, carts: null, todos: null });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated) return;

        async function fetchStats() {
            setLoading(true);
            try {
                const baseUrl = process.env.DUMMYJSON_API_BASE || "https://dummyjson.com";

                const [usersRes, productsRes, cartsRes, todosRes] = await Promise.all([
                    fetch(`${baseUrl}/users?limit=0`),
                    fetch(`${baseUrl}/products?limit=0`),
                    fetch(`${baseUrl}/carts?limit=0`),
                    fetch(`${baseUrl}/todos?limit=0`),
                ]);

                const [usersData, productsData, cartsData, todosData] = await Promise.all([
                    usersRes.json(),
                    productsRes.json(),
                    cartsRes.json(),
                    todosRes.json(),
                ]);

                setStats({
                    users: usersData.total,
                    products: productsData.total,
                    carts: cartsData.total,
                    todos: todosData.total,
                });
            } catch {
                setStats({ users: 0, products: 0, carts: 0, todos: 0 });
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
    }, [isAuthenticated]);

    if (!isAuthenticated) return null;

    return (
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
            <Box
                sx={{
                    mb: 4,
                    p: 3,
                    borderRadius: 3,
                    background: "linear-gradient(135deg, #4e73df, #1cc88a)",
                    color: "white",
                    boxShadow: 3,
                }}
            >
                <Typography variant="h4" fontWeight="bold">
                    Welcome to the Dashboard
                </Typography>
                <Typography variant="subtitle1" sx={{ mt: 1, opacity: 0.9 }}>
                    Overview of your system statistics
                </Typography>
            </Box>

            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <Grid container spacing={3} sx={{ mb: 5 }}>
                    {[
                        { label: "Total Users", value: stats.users, color: "#4e73df" },
                        { label: "Total Products", value: stats.products, color: "#1cc88a" },
                        { label: "Total Carts", value: stats.carts, color: "#36b9cc" },
                        { label: "Total Todos", value: stats.todos, color: "#f6c23e" },
                    ].map((item, index) => (
                        <Grid key={index} item xs={12} sm={6} md={3}>
                            <Paper
                                sx={{
                                    p: 3,
                                    borderRadius: 3,
                                    textAlign: "center",
                                    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        transform: "translateY(-6px)",
                                        boxShadow: "0px 6px 16px rgba(0,0,0,0.2)",
                                    },
                                }}
                            >
                                <Typography
                                    variant="subtitle2"
                                    sx={{ color: "text.secondary", fontWeight: 600 }}
                                >
                                    {item.label}
                                </Typography>
                                <Typography
                                    variant="h4"
                                    sx={{ color: item.color, fontWeight: "bold", mt: 1 }}
                                >
                                    {item.value}
                                </Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            )}

            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    justifyContent: { xs: "center", sm: "flex-start" },
                }}
            >
                <Button
                    component={Link}
                    href="/users"
                    variant="contained"
                    sx={{
                        px: 4,
                        py: 1.2,
                        borderRadius: 2,
                        fontSize: "1rem",
                    }}
                >
                    Go to Users
                </Button>

                <Button
                    component={Link}
                    href="/products"
                    variant="outlined"
                    sx={{
                        px: 4,
                        py: 1.2,
                        borderRadius: 2,
                        fontSize: "1rem",
                    }}
                >
                    Go to Products
                </Button>
            </Box>
        </Box>
    );
}
