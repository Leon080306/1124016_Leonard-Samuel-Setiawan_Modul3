import { Card, CardContent, CardHeader, Divider, FormControl, FormControlLabel, FormGroup, FormLabel, Radio, RadioGroup, SpeedDial, TextField, Typography } from "@mui/material";
import { useState, useEffect, useMemo } from "react";
import { LetterAvatar } from "../components/LetterAvatar";
import { useNavigate } from "react-router";
import FilterListIcon from '@mui/icons-material/FilterList';

type sortType = {
    sortBy: string;
    order: string;
}

export default function PostList() {
    const [postList, setPostList] = useState<Post[]>([]);
    const [isFabOpen, setIsFabOpen] = useState(false);
    const [searchTitle, setSearchTitle] = useState("");
    const [sort, setSort] = useState<sortType | undefined>();
    const navigate = useNavigate();

    useEffect(() => {
        const reloadPostList = async () => {
            const response = await fetch("http://localhost:5173/api/post");
            if (response.status !== 200) {
                alert("Failed to fetch post");
                return;
            }
            const data = await response.json();
            setPostList(data.records);
            console.log(data.records);
        }
        reloadPostList();
    }, [])

    const filteredPost = useMemo(() => {
        if (searchTitle === "") {
            return postList;
        }
        return postList.filter(post => post.title.toLowerCase().includes(searchTitle.toLowerCase()));
    }, [postList, searchTitle])

    const sortedPost = useMemo(() => {
        if (!sort) {
            return filteredPost;
        }

        return [...filteredPost].sort((a, b) => {
            if (sort.sortBy === "title") {
                return sort.order === "asc"
                    ? a.title.localeCompare(b.title)
                    : b.title.localeCompare(a.title);

            } else if (sort.sortBy === "username") {
                return sort.order === "asc"
                    ? a.user.name.localeCompare(b.user.name)
                    : b.user.name.localeCompare(a.user.name);

            } else if (sort.sortBy === "date") {
                return sort.order === "asc"
                    ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
                    : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }

            return 0;
        });

    }, [filteredPost, sort]);


    type Post = {
        createdAt: string;
        deletedAt: string;
        id: string;
        updatedAt: string;
        content: string;
        status: string;
        title: string;
        user: {
            name: string;
        };
        userId: string;
    }

    return (
        <div>
            <h1 style={{ textAlign: "center" }}>Posts List</h1>
            <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "32px",
                paddingInline: "32px"
            }}>
                {sortedPost.map((post) => (
                    <Card
                        key={post.id} sx={{
                            width: 400,
                            height: 200,
                            boxShadow: 5,
                            cursor: "pointer"
                        }}
                        onClick={() => navigate(`/post/${post.id}`)}
                    >
                        <CardHeader
                            avatar={
                                <LetterAvatar name={post.user.name} />
                            }
                            title={post.title}
                            subheader={post.user.name + " " + new Date(post.createdAt).toDateString()}
                        />
                        <Divider />
                        <CardContent>
                            <Typography variant="body2" sx={{
                                color: 'text.secondary',
                                maxHeight: "100px",
                                overflow: "auto"
                            }}>
                                {post.content}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <SpeedDial
                ariaLabel="SpeedDial basic example"
                sx={{ position: 'fixed', bottom: 32, right: 32 }}
                icon={<FilterListIcon />}
                onClick={() => {
                    if (isFabOpen) {
                        setIsFabOpen(false);
                    } else {
                        setIsFabOpen(true);
                    }
                }}
            >
            </SpeedDial>
            {isFabOpen && (
                <div
                    style={{
                        position: "fixed",
                        width: 350,
                        height: 400,
                        bottom: 110,
                        right: 32,
                        backgroundColor: "white",
                        paddingInline: "24px",
                        borderRadius: "8px",
                        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)"
                    }}
                >
                    <h2 style={{ height: "20px", fontSize: "20px" }}>Search Posts</h2>
                    <TextField label="Enter Post Title" variant="outlined" sx={{
                        width: "100%",
                        marginTop: "8px"
                    }} onChange={(e) => {
                        { setSearchTitle(e.target.value) }
                    }} />
                    <h2 style={{ height: "20px", fontSize: "20px" }}>Sort Posts</h2>
                    <FormGroup>
                        <FormControl>
                            <RadioGroup
                                aria-labelledby="demo-radio-buttons-group-label"
                                defaultValue="dateAscending"
                                name="radio-buttons-group"
                                onChange={(e) => {
                                    const sortType = e.target.value.split(",");
                                    setSort({ sortBy: sortType[0], order: sortType[1] });
                                }}
                            >
                                <FormLabel id="demo-radio-buttons-group-label">By Title</FormLabel>
                                <div style={{ display: "flex", gap: "12px" }}>
                                    <FormControlLabel value="title,asc" control={<Radio />} label="Ascending" />
                                    <FormControlLabel value="title,desc" control={<Radio />} label="Descending" />
                                </div>

                                <FormLabel id="demo-radio-buttons-group-label">By User Name</FormLabel>
                                <div style={{ display: "flex", gap: "12px" }}>
                                    <FormControlLabel value="username,asc" control={<Radio />} label="Ascending" />
                                    <FormControlLabel value="username,desc" control={<Radio />} label="Descending" />
                                </div>

                                <FormLabel id="demo-radio-buttons-group-label">By Date</FormLabel>
                                <div style={{ display: "flex", gap: "12px" }}>
                                    <FormControlLabel value="date,asc" control={<Radio />} label="Ascending" />
                                    <FormControlLabel value="date,desc" control={<Radio />} label="Descending" />
                                </div>
                            </RadioGroup>
                        </FormControl>
                    </FormGroup>
                </div>
            )}
        </div>
    );
}