import React, { useEffect, useState } from 'react';
import { Table, Container } from 'react-bootstrap';

const Actors = () => {
    const [actors, setActors] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/persons") 
            .then(res => res.json())
            .then(data => setActors(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <Container className="mt-5">
            <h2>Actors / Persons</h2>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Birth Year</th>
                    </tr>
                </thead>
                <tbody>
                    {actors.map((a, i) => (
                        <tr key={i}>
                            <td>{a.primaryName}</td> 
                            <td>{a.birthYear}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default Actors;