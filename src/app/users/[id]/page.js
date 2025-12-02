"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    CircularProgress,
    Avatar,
    Divider,
} from "@mui/material";

export default function UserDetailPage() {
    const { id } = useParams();
    const router = useRouter();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(`https://dummyjson.com/users/${id}`);
                if (!res.ok) throw new Error("Failed to fetch user");
                const data = await res.json();
                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        if (id) fetchUser();
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Typography color="error" align="center" sx={{ mt: 4 }}>
                {error}
            </Typography>
        );
    }

    if (!user) {
        return (
            <Typography align="center" sx={{ mt: 4 }}>
                User not found.
            </Typography>
        );
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Paper
                elevation={4}
                sx={{
                    borderRadius: "18px",
                    p: 4,
                    textAlign: "center",
                }}
            >
                <Avatar
                    src={user.image}
                    alt={user.firstName}
                    sx={{
                        width: 120,
                        height: 120,
                        mx: "auto",
                        mb: 2,
                        border: "3px solid #ddd",
                    }}
                />

                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                    {user.firstName} {user.lastName}
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    @{user.username}
                </Typography>

                <Divider sx={{ my: 2 }} />


                <Box sx={{ textAlign: "left", px: 1, fontSize: "16px" }}>
                    <Typography sx={{ mb: 1 }}>
                        <strong>Email:</strong> {user.email}
                    </Typography>

                    <Typography sx={{ mb: 1 }}>
                        <strong>Gender:</strong> {user.gender}
                    </Typography>

                    <Typography sx={{ mb: 1 }}>
                        <strong>Phone:</strong> {user.phone}
                    </Typography>

                    <Typography sx={{ mb: 1 }}>
                        <strong>Age:</strong> {user.age}
                    </Typography>

                    <Typography sx={{ mb: 1 }}>
                        <strong>Company:</strong> {user.company?.name || "-"}
                    </Typography>

                    <Typography sx={{ mb: 1 }}>
                        <strong>Address:</strong>{" "}
                        {user.address?.address}, {user.address?.city}
                    </Typography>
                </Box>


                <Box sx={{ mt: 4 }}>
                    <Button
                        variant="contained"
                        onClick={() => router.back()}
                        sx={{
                            borderRadius: "12px",
                            px: 4,
                            py: 1.2,
                            fontWeight: 600,
                        }}
                    >
                        Back to Users
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
