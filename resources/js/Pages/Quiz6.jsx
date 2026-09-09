import { useState } from "react";
import { router } from "@inertiajs/react";

export default function Quiz6({ weights }) {
    const [form, setForm] = useState({ id: null, weight: "", date: "" });
    const max = Math.max(...weights.map(w => w.weight), 1);

    const submit = (e) => {
        e.preventDefault();
        form.id ? router.put(`/weights/${form.id}`, form) : router.post("/weights", form);
        setForm({ id: null, weight: "", date: "" });
    };

    return (
        <div style={{ maxWidth: 600, margin: "40px auto" }}>
            <h1>EP6: บันทึกน้ำหนัก</h1>
            <div style={{ display: "flex", alignItems: "flex-end", height: 150, gap: 6 }}>
                {weights.map(w => (
                    <div key={w.id} style={{ textAlign: "center", flex: 1 }}>
                        <div style={{ height: (w.weight/max)*120, background: "#4f46e5" }} />
                        <small>{w.weight}</small>
                    </div>
                ))}
            </div>
            <form onSubmit={submit} style={{ marginTop: 20 }}>
                <input type="number" step="0.1" placeholder="น้ำหนัก" value={form.weight}
                    onChange={e => setForm({...form, weight: e.target.value})} required />
                <input type="date" value={form.date}
                    onChange={e => setForm({...form, date: e.target.value})} required />
                <button>{form.id ? "อัปเดต" : "เพิ่ม"}</button>
            </form>
            <table style={{ width: "100%", marginTop: 20 }}>
                <tbody>
                    {weights.map(w => (
                        <tr key={w.id}>
                            <td>{w.date}</td><td>{w.weight} kg</td>
                            <td>
                                <button onClick={() => setForm({id:w.id, weight:w.weight, date:w.date})}>แก้ไข</button>
                                <button onClick={() => router.delete(`/weights/${w.id}`)}>ลบ</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}