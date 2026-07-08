// resources/js/Pages/Quiz4.jsx
import BootstrapLayout from "@/Layouts/BootstrapLayout";
import React, { useState, useEffect } from "react";

const Quiz4 = () => {
    const [books, setBooks] = useState([]);

    const loadData = async () => {
        try {
            const response = await fetch("/api/books");
            const data = await response.json();
            setBooks(data);
        } catch (error) {
            console.error("There was an error fetching the books!", error);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <BootstrapLayout>
            <div className="container my-4">
                <h1>รายการหนังสือ (Quiz 4)</h1>
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>ชื่อหนังสือ</th>
                            <th>ผู้แต่ง</th>
                            <th>ปี</th>
                            <th>ราคา</th>
                            <th>คงเหลือ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((item) => (
                            <tr key={item.id}>
                                <td>{item.title}</td>
                                <td>{item.author}</td>
                                <td>{item.year}</td>
                                <td>{item.price}</td>
                                <td>{item.stock}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </BootstrapLayout>
    );
};

export default Quiz4;