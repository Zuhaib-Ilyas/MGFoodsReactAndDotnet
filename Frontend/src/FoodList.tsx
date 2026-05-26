import { useState, useEffect } from "react"; // 1. useEffect ko yahan import kiya
import { type food } from "./types/food";

function FoodList() {
    const [foods, setFoods] = useState<food[]>([]);

    const fetchFood = async () => {
        const response = await fetch('https://localhost:5000/api/Food');
        const data = await response.json();
        console.log("Database se aaya hua data:", data);
        setFoods(data);
    };

    // 2. Jo line 19 par khulla khara tha, use ISS useEffect ke andar band kar dein:
    useEffect(() => {
        fetchFood();
    }, []); // <-- Yeh khali brackets [] batate hain ki sirf EID (ek baar) chalana hai!

    return (
        <>
            <h1>MG Foods List</h1>
            <table>
                <thead>
                    <tr>
                        <th>Event Name</th>
                        <th>Vendor Name</th>
                        <th>Food Rating </th>
                    </tr>
                </thead>
                <tbody>
                    {foods.map((item) => (
                        <tr key={item.foodId}>
                            <td>{item.eventName}</td>
                            <td>{item.vendorName}</td>
                            <td>{item.foodRating}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default FoodList;