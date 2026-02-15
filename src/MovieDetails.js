import React, { useEffect, useState } from 'react';

import { useParams } from 'react-router-dom';

import { Container, Button, Card } from 'react-bootstrap';



const MovieDetails = () => {

    const { id } = useParams();

    const [movie, setMovie] = useState(null);

    const [error, setError] = useState(null);



    useEffect(() => {

        fetch(`http://localhost:5000/api/movies/${id}`)

            .then(res => {

                if (!res.ok) {

                    throw new Error("Movie not found");

                }

                return res.json();

            })

            .then(data => {

                const finalData = Array.isArray(data) ? data[0] : data;

                setMovie(finalData);

            })

            .catch(err => {

                setError(err.message);

            });

    }, [id]);



    if (error) return <div className="text-danger mt-5 text-center">Error: {error}</div>;

    if (!movie) return <div className="text-white mt-5 text-center">Loading...</div>;



    return (

        <Container className="mt-5 text-center">

            <Card style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>

                <Card.Body>

                    <Card.Title><h1>{movie.title}</h1></Card.Title>

                   

                    <Card.Subtitle className="mb-2 text-muted">

                        Year: {movie.year}

                    </Card.Subtitle>

                   

                    <Card.Text className="mt-4">

                        <strong>Original Title:</strong> {movie.originalTitle}<br/>

                       

                        <strong>Type:</strong> {movie.type || "N/A"}<br/>

                       

                        <strong>Adult Movie:</strong> {movie.isAdult === "true" ? "Yes" : "No"}

                    </Card.Text>



                    <Button variant="warning" className="mt-3">

                        ⭐ Bookmark This Movie

                    </Button>

                </Card.Body>

            </Card>

        </Container>

    );

};



export default MovieDetails;