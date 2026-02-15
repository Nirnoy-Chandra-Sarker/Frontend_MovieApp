import React, { useEffect, useState } from 'react';
import { Table, Container, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState(null);

    const fetchMovies = (searchTerm) => {
        let url = "http://localhost:5000/api/movies"; 

        if (searchTerm) {
            url = `http://localhost:5000/api/movies/search/${searchTerm}`;
        }

        fetch(url)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Network response was not ok (Status: ${res.status})`);
                }
                return res.json();
            })
            .then(data => {
                console.log("Data from backend:", data); 
                setMovies(data);
                setError(null);
            })
            .catch(err => {
                console.error("Error:", err);
                setError("Could not connect to Backend. Is it running on port 5000?");
            });
    };

    useEffect(() => {
        fetchMovies(); 
    }, []);

    const handleSearch = () => {
        fetchMovies(search);
    };

    return (
        <Container className="mt-5">
            <Row className="mb-4">
                <Col><h2>Movies List</h2></Col>
                <Col>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Form.Control 
                            type="text" 
                            placeholder="Search title (Search For Your Favourite Movies)" 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Button variant="primary" onClick={handleSearch}>Search</Button>
                    </div>
                </Col>
            </Row>

            {error && <Alert variant="danger">{error}</Alert>}

            <Table striped bordered hover responsive>
                <thead className="bg-dark text-white">
                    <tr>
                        <th>Title</th>
                        <th>Year</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>
                    {movies.map((m, i) => (
                        <tr key={i}>
                            <td>
                                <Link to={`/movie/${m.tconst || m.titleId || m.id}`} style={{ textDecoration: 'none', fontWeight: 'bold' }}>
                                    {m.title || m.primaryTitle || m.Title || "No Title"}
                                </Link>
                            </td>
                            <td>
                                {m.year || m.startYear || m.Year || "N/A"}
                            </td>
                            <td>
                                {m.type || m.titleTypeId || m.Type || "Unknown"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default Movies;