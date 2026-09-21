import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const emptyForm = {
        name: '',
        description: '',
        start_date: '',
        end_date: '',
        budget: '',
        employee_id: '',
        status: 'Pending',
    };
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        fetchProjects();
        fetchEmployees();
    }, []);

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(null), 2500);
    };

    const fetchProjects = async () => {
        setLoading(true);
        const res = await axios.get('/api/projects');
        setProjects(res.data);
        setLoading(false);
    };

    const fetchEmployees = async () => {
        const res = await axios.get('/api/employees');
        setEmployees(res.data);
    };

    const openCreateModal = () => {
        setEditingProject(null);
        setForm(emptyForm);
        setErrors({});
        setShowModal(true);
    };

    const openEditModal = (project) => {
        setEditingProject(project);
        setForm({
            name: project.name,
            description: project.description ?? '',
            start_date: project.start_date,
            end_date: project.end_date ?? '',
            budget: project.budget ?? '',
            employee_id: project.employee_id ?? '',
            status: project.status,
        });
        setErrors({});
        setShowModal(true);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleDateChange = (e) => {
        const { name, valueAsDate } = e.target;
        setForm({
            ...form,
            [name]: valueAsDate ? valueAsDate.toISOString().slice(0, 10) : '',
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProject) {
                await axios.put(`/api/projects/${editingProject.id}`, form);
                showToast('แก้ไขโครงการเรียบร้อยแล้ว');
            } else {
                await axios.post('/api/projects', form);
                showToast('เพิ่มโครงการเรียบร้อยแล้ว');
            }
            setShowModal(false);
            fetchProjects();
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors);
            }
        }
    };

    const confirmDelete = (project) => setDeleteTarget(project);

    const handleDelete = async () => {
        if (!deleteTarget) return;
        await axios.delete(`/api/projects/${deleteTarget.id}`);
        setDeleteTarget(null);
        showToast('ลบโครงการเรียบร้อยแล้ว');
        fetchProjects();
    };

    const statusStyle = {
        'Pending': 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-sm shadow-amber-200',
        'In Progress': 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-200',
        'Completed': 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-sm shadow-emerald-200',
    };

    const formatBudget = (value) => {
        if (!value) return '-';
        return '฿' + Number(value).toLocaleString('th-TH', { maximumFractionDigits: 0 });
    };

    const avatarPalette = [
        'bg-gradient-to-br from-rose-400 to-pink-500 ring-rose-200',
        'bg-gradient-to-br from-blue-400 to-indigo-500 ring-blue-200',
        'bg-gradient-to-br from-violet-400 to-purple-500 ring-violet-200',
        'bg-gradient-to-br from-amber-400 to-orange-500 ring-amber-200',
        'bg-gradient-to-br from-emerald-400 to-teal-500 ring-emerald-200',
        'bg-gradient-to-br from-cyan-400 to-sky-500 ring-cyan-200',
    ];
    const getAvatarStyle = (id) => avatarPalette[id % avatarPalette.length];
    const getInitials = (name) => (name ? name.trim().slice(0, 1).toUpperCase() : '?');

    const total = projects.length;
    const pendingCount = projects.filter((p) => p.status === 'Pending').length;
    const inProgressCount = projects.filter((p) => p.status === 'In Progress').length;
    const completedCount = projects.filter((p) => p.status === 'Completed').length;

    const FolderIcon = (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-19.5 0v6a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25v-6m-19.5 0A2.25 2.25 0 014.5 10.5h15a2.25 2.25 0 012.25 2.25m-19.5 0v-.375c0-.621.504-1.125 1.125-1.125H9.75l1.5 1.5h7.125c.621 0 1.125.504 1.125 1.125v.375" />
        </svg>
    );
    const ClockIcon = (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );
    const TrendingIcon = (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.518l2.74-1.22m0 0l-5.94-2.281m5.94 2.28l-2.28 5.941" />
        </svg>
    );
    const CheckIcon = (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );
    const PencilIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 21H4.5" />
        </svg>
    );
    const TrashIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
    );
    const SparkleIcon = (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
        </svg>
    );

    const stats = [
        { label: 'โครงการทั้งหมด', value: total, icon: FolderIcon },
        { label: 'รอดำเนินการ', value: pendingCount, icon: ClockIcon },
        { label: 'กำลังดำเนินการ', value: inProgressCount, icon: TrendingIcon },
        { label: 'เสร็จสิ้น', value: completedCount, icon: CheckIcon },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-violet-50/40">
            <div className="max-w-6xl mx-auto px-6 py-10">

                {/* Hero banner */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 shadow-xl shadow-blue-200/50 p-8 mb-8">
                    <div className="absolute top-0 right-0 h-64 w-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
                    <div className="absolute bottom-0 left-0 h-48 w-48 bg-white/10 rounded-full blur-3xl -ml-10 -mb-10" />

                    <div className="relative flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                <SparkleIcon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white tracking-tight">ระบบบริหารโครงการ</h1>
                                <p className="text-sm text-white/70">Project Management System</p>
                            </div>
                        </div>
                        <button
                            onClick={openCreateModal}
                            className="bg-white text-indigo-600 font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all"
                        >
                            + เพิ่มโครงการ
                        </button>
                    </div>

                    <div className="relative grid grid-cols-4 gap-4">
                        {stats.map((s) => {
                            const Icon = s.icon;
                            return (
                                <div key={s.label} className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-4 hover:bg-white/20 transition-colors">
                                    <Icon className="h-5 w-5 text-white/80 mb-2" />
                                    <p className="text-3xl font-bold text-white tracking-tight">{s.value}</p>
                                    <p className="text-xs text-white/70 mt-0.5">{s.label}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/60 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gradient-to-r from-gray-50 to-blue-50/40 border-b border-gray-100">
                                    <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 tracking-wide">ชื่อโครงการ</th>
                                    <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 tracking-wide">ระยะเวลา</th>
                                    <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 tracking-wide">งบประมาณ</th>
                                    <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 tracking-wide">ผู้รับผิดชอบ</th>
                                    <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 tracking-wide">สถานะ</th>
                                    <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 tracking-wide text-right">จัดการ</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {loading && (
                                    <tr>
                                        <td colSpan={6} className="px-5 py-16 text-center text-sm text-gray-400">
                                            กำลังโหลดข้อมูล...
                                        </td>
                                    </tr>
                                )}

                                {!loading && projects.map((p) => (
                                    <tr key={p.id} className="hover:bg-gradient-to-r hover:from-blue-50/40 hover:to-violet-50/40 transition-colors group">
                                        <td className="px-5 py-3.5 text-sm font-semibold text-gray-800">{p.name}</td>
                                        <td className="px-5 py-3.5 text-sm text-gray-500 whitespace-nowrap">
                                            {p.start_date}{p.end_date ? ` – ${p.end_date}` : ''}
                                        </td>
                                        <td className="px-5 py-3.5 text-sm font-medium text-gray-700 max-w-[160px] truncate" title={formatBudget(p.budget)}>
                                            {formatBudget(p.budget)}
                                        </td>
                                        <td className="px-5 py-3.5 text-sm text-gray-600">
                                            {p.employee ? (
                                                <div className="flex items-center gap-2">
                                                    <span className={`h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white ring-2 ring-offset-1 ${getAvatarStyle(p.employee.id)}`}>
                                                        {getInitials(p.employee.name)}
                                                    </span>
                                                    {p.employee.name}
                                                </div>
                                            ) : '-'}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[p.status]}`}>
                                                {p.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openEditModal(p)}
                                                className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                                title="แก้ไข"
                                            >
                                                <PencilIcon />
                                            </button>
                                            <button
                                                onClick={() => confirmDelete(p)}
                                                className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                                title="ลบ"
                                            >
                                                <TrashIcon />
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {!loading && projects.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-5 py-16">
                                            <div className="flex flex-col items-center justify-center text-center gap-2">
                                                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center mb-1">
                                                    <FolderIcon className="h-7 w-7 text-blue-400" />
                                                </div>
                                                <p className="text-sm text-gray-400">ยังไม่มีโครงการ</p>
                                                <button
                                                    onClick={openCreateModal}
                                                    className="text-sm text-blue-600 font-semibold underline underline-offset-2 mt-1"
                                                >
                                                    เพิ่มโครงการแรก
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Create / Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-7 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
                                <FolderIcon className="h-5 w-5 text-white" />
                            </div>
                            <h2 className="text-lg font-bold text-gray-900">
                                {editingProject ? 'แก้ไขโครงการ' : 'เพิ่มโครงการใหม่'}
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 tracking-wide mb-1.5">ชื่อโครงการ</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-500 tracking-wide mb-1.5">รายละเอียด</label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    rows={3}
                                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 tracking-wide mb-1.5">วันที่เริ่ม</label>
                                    <input
                                        type="date"
                                        name="start_date"
                                        value={form.start_date}
                                        onChange={handleDateChange}
                                        className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                                    />
                                    {errors.start_date && <p className="text-red-500 text-xs mt-1">{errors.start_date[0]}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 tracking-wide mb-1.5">วันที่สิ้นสุด</label>
                                    <input
                                        type="date"
                                        name="end_date"
                                        value={form.end_date}
                                        onChange={handleDateChange}
                                        className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                                    />
                                    {errors.end_date && <p className="text-red-500 text-xs mt-1">{errors.end_date[0]}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-500 tracking-wide mb-1.5">งบประมาณ (บาท)</label>
                                <input
                                    type="number"
                                    name="budget"
                                    value={form.budget}
                                    onChange={handleChange}
                                    min="0"
                                    max="999999999"
                                    step="0.01"
                                    placeholder="เช่น 50000"
                                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-500 tracking-wide mb-1.5">ผู้รับผิดชอบ</label>
                                <select
                                    name="employee_id"
                                    value={form.employee_id}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                                >
                                    <option value="">-- เลือกพนักงาน --</option>
                                    {employees.map((emp) => (
                                        <option key={emp.id} value={emp.id}>
                                            {emp.name} ({emp.position})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-500 tracking-wide mb-1.5">สถานะ</label>
                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-2 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                                >
                                    ยกเลิก
                                </button>
                                <button
                                    type="submit"
                                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all"
                                >
                                    บันทึก
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete confirmation modal */}
            {deleteTarget && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7">
                        <div className="h-12 w-12 rounded-2xl bg-red-50 flex items-center justify-center mb-4">
                            <TrashIcon />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">ยืนยันการลบ</h2>
                        <p className="text-sm text-gray-500 mb-6">
                            ต้องการลบโครงการ "<span className="font-semibold text-gray-700">{deleteTarget.name}</span>" ใช่ไหม?
                        </p>
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setDeleteTarget(null)}
                                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                            >
                                ยกเลิก
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white text-sm font-semibold shadow-lg shadow-red-200 hover:shadow-xl transition-all"
                            >
                                ลบโครงการ
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            {toast && (
                <div className="fixed bottom-6 right-6 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-sm px-5 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2">
                    <SparkleIcon className="h-4 w-4 text-blue-300" />
                    {toast}
                </div>
            )}
        </div>
    );
}