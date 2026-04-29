import { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Users, Calendar, FileText, ClipboardList,
  AlertTriangle, Bed, User, LogOut, HeartPulse,
  Stethoscope, Clock, TrendingUp, Menu, X, Eye, Pencil, CheckCircle
} from 'lucide-react';
import Topbar from '../../components/hospital/Topbar';
import StatCard from '../../components/hospital/StatCard';
import Modal from '../../components/hospital/Modal';
import { ToastContainer } from '../../components/hospital/Toast';
import { useToast } from '../../hooks/useToast';

const sidebarLinks = [
  { icon: LayoutDashboard, label: 'لوحة التحكم', path: '/doctor/dashboard' },
  { icon: Users, label: 'مرضى اليوم', path: '/doctor/today-patients' },
  { icon: Calendar, label: 'الجدول الأسبوعي', path: '/doctor/schedule' },
  { icon: ClipboardList, label: 'التشخيص والملاحظات', path: '/doctor/diagnosis' },
  { icon: AlertTriangle, label: 'مستوى الخطورة', path: '/doctor/risk' },
  { icon: Bed, label: 'الأسرة المتاحة', path: '/doctor/beds' },
  { icon: User, label: 'ملفي الشخصي', path: '/doctor/profile' },
];

const INITIAL_PATIENTS = [
  { id: 1, name: 'محمد أحمد السيد', age: 45, time: '9:00 ص', status: 'waiting', complaint: 'ألم في الصدر وضيق تنفس', risk: 'high', phone: '01001112233', blood: 'A+', address: 'حلوان، القاهرة' },
  { id: 2, name: 'نورا عبدالله الرشيدي', age: 32, time: '9:30 ص', status: 'in-progress', complaint: 'صداع نصفي مزمن', risk: 'medium', phone: '01122334455', blood: 'B+', address: 'مدينة نصر' },
  { id: 3, name: 'خالد عمر الدالي', age: 58, time: '10:00 ص', status: 'done', complaint: 'متابعة ضغط الدم', risk: 'low', phone: '01233445566', blood: 'O-', address: 'المعادي' },
  { id: 4, name: 'أميرة سعيد جمعة', age: 28, time: '10:30 ص', status: 'waiting', complaint: 'ألم في الظهر', risk: 'low', phone: '01344556677', blood: 'AB+', address: 'الزيتون' },
  { id: 5, name: 'عبدالرحمن حسين مكاوي', age: 67, time: '11:00 ص', status: 'waiting', complaint: 'ألم مفاصل وتورم', risk: 'medium', phone: '01455667788', blood: 'A-', address: 'شبرا الخيمة' },
];

const schedule = [
  { day: 'الأحد', date: '20 أبريل', slots: 8, booked: 7 },
  { day: 'الاثنين', date: '21 أبريل', slots: 10, booked: 6 },
  { day: 'الثلاثاء', date: '22 أبريل', slots: 8, booked: 8 },
  { day: 'الأربعاء', date: '23 أبريل', slots: 6, booked: 4 },
  { day: 'الخميس', date: '24 أبريل', slots: 10, booked: 9 },
];

const riskColor = { high: 'badge-danger', medium: 'badge-warning', low: 'badge-success' };
const riskLabel = { high: 'مرتفع', medium: 'متوسط', low: 'منخفض' };
const statusLabel = { waiting: 'انتظار', 'in-progress': 'جارٍ', done: 'انتهى' };
const statusBadge = { waiting: 'badge-warning', 'in-progress': 'badge-info', done: 'badge-success' };

function PatientViewModal({ patient, onClose }) {
  const medHistory = [
    { date: '10 مارس 2025', diagnosis: 'ارتفاع ضغط الدم', treatment: 'أدوية خافضة للضغط', result: 'تحسن' },
    { date: '5 يناير 2025', diagnosis: 'تعب عام وأنيميا', treatment: 'حديد + فيتامينات', result: 'شُفي' },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-black" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>{patient.name.charAt(0)}</div>
        <div>
          <h3 className="text-lg font-black text-slate-900">{patient.name}</h3>
          <p className="text-slate-500 text-sm">{patient.age} سنة • {patient.blood} • {patient.phone}</p>
          <p className="text-slate-400 text-xs">{patient.address}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="p-3 rounded-xl bg-slate-50"><p className="text-slate-400 text-xs mb-1">الشكوى</p><p className="text-slate-800 font-medium text-sm">{patient.complaint}</p></div>
        <div className="p-3 rounded-xl bg-slate-50"><p className="text-slate-400 text-xs mb-1">مستوى الخطورة</p><span className={riskColor[patient.risk]}>{riskLabel[patient.risk]}</span></div>
        <div className="p-3 rounded-xl bg-slate-50"><p className="text-slate-400 text-xs mb-1">موعد اليوم</p><p className="text-slate-800 font-medium text-sm">{patient.time}</p></div>
        <div className="p-3 rounded-xl bg-slate-50"><p className="text-slate-400 text-xs mb-1">الحالة</p><span className={statusBadge[patient.status]}>{statusLabel[patient.status]}</span></div>
      </div>
      <h4 className="font-bold text-slate-900 mb-3">السجل الطبي السابق</h4>
      <div className="space-y-2">
        {medHistory.map((h, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-teal-50">
            <div className="w-2 h-2 rounded-full flex-shrink-0 bg-teal-400" />
            <div className="flex-1"><p className="font-medium text-slate-800 text-sm">{h.diagnosis}</p><p className="text-slate-400 text-xs">{h.date} — {h.treatment}</p></div>
            <span className="badge-success text-xs">{h.result}</span>
          </div>
        ))}
      </div>
      <button onClick={onClose} className="mt-5 w-full py-3 rounded-xl text-white font-bold font-cairo" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>إغلاق</button>
    </div>
  );
}

function DiagnosisModal({ patient, onSave, onClose }) {
  const [form, setForm] = useState({ diagnosis: '', medications: '', notes: '', risk: 'medium', nextVisit: '' });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <form className="p-6 space-y-4" onSubmit={e => { e.preventDefault(); onSave(form); }}>
      <div className="p-4 rounded-xl bg-teal-50 border border-teal-100 mb-2">
        <p className="font-semibold text-slate-800">{patient?.name}</p>
        <p className="text-slate-500 text-sm">{patient?.complaint}</p>
      </div>
      <div>
        <label className="block text-slate-600 text-sm font-semibold mb-1">التشخيص</label>
        <input required value={form.diagnosis} onChange={e => set('diagnosis', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 outline-none focus:border-teal-400 font-cairo" placeholder="أدخل التشخيص الطبي..." />
      </div>
      <div>
        <label className="block text-slate-600 text-sm font-semibold mb-1">الأدوية الموصوفة</label>
        <input value={form.medications} onChange={e => set('medications', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 outline-none focus:border-teal-400 font-cairo" placeholder="اسم الدواء، الجرعة، المدة..." />
      </div>
      <div>
        <label className="block text-slate-600 text-sm font-semibold mb-1">ملاحظات الطبيب</label>
        <textarea value={form.notes} onChange={e => set('notes', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 h-24 resize-none font-cairo outline-none focus:border-teal-400" placeholder="ملاحظات إضافية..." />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-slate-600 text-sm font-semibold mb-1">مستوى الخطورة</label>
          <select value={form.risk} onChange={e => set('risk', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 font-cairo outline-none">
            <option value="low">منخفض</option><option value="medium">متوسط</option><option value="high">مرتفع</option>
          </select>
        </div>
        <div>
          <label className="block text-slate-600 text-sm font-semibold mb-1">موعد المتابعة</label>
          <input type="date" value={form.nextVisit} onChange={e => set('nextVisit', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 font-cairo outline-none focus:border-teal-400" />
        </div>
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold font-cairo">إلغاء</button>
        <button type="submit" className="flex-1 py-3 rounded-xl text-white font-bold font-cairo" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>حفظ التشخيص</button>
      </div>
    </form>
  );
}

function TodayPatients() {
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [viewP, setViewP] = useState(null);
  const [diagP, setDiagP] = useState(null);
  const { toasts, addToast, removeToast } = useToast();

  const changeStatus = (id, status) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    const labels = { 'in-progress': 'جارٍ الفحص', done: 'اكتمل الفحص' };
    addToast(`تم تحديث الحالة: ${labels[status] || status}`, 'info');
  };

  const saveDiagnosis = (form) => {
    setPatients(prev => prev.map(p => p.id === diagP.id ? { ...p, status: 'done', risk: form.risk } : p));
    setDiagP(null);
    addToast('تم حفظ التشخيص بنجاح ✓', 'success');
  };

  return (
    <div className="p-6 fade-in">
      <div className="section-header"><div className="section-header-line" style={{ background: 'linear-gradient(180deg, #14b8a6, #0d9488)' }} /><h3 className="text-xl font-bold">مرضى اليوم</h3></div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { l: 'انتظار', c: patients.filter(p => p.status === 'waiting').length, color: '#f59e0b' },
          { l: 'جارٍ الفحص', c: patients.filter(p => p.status === 'in-progress').length, color: '#2563eb' },
          { l: 'انتهى', c: patients.filter(p => p.status === 'done').length, color: '#14b8a6' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-slate-100">
            <div className="text-3xl font-black" style={{ color: s.color }}>{s.c}</div>
            <div className="text-slate-500 text-sm mt-1">{s.l}</div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
        <table className="hospital-table">
          <thead><tr><th>المريض</th><th>العمر</th><th>الموعد</th><th>الشكوى</th><th>الخطورة</th><th>الحالة</th><th>إجراء</th></tr></thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>{p.name.charAt(0)}</div>
                    <span className="font-medium text-slate-800">{p.name}</span>
                  </div>
                </td>
                <td className="text-slate-600">{p.age} سنة</td>
                <td><span className="flex items-center gap-1 text-slate-500 text-sm"><Clock className="w-3 h-3" />{p.time}</span></td>
                <td className="text-slate-600 text-sm max-w-32 truncate">{p.complaint}</td>
                <td><span className={riskColor[p.risk]}>{riskLabel[p.risk]}</span></td>
                <td><span className={statusBadge[p.status]}>{statusLabel[p.status]}</span></td>
                <td>
                  <div className="flex gap-1">
                    <button onClick={() => setViewP(p)} className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100" title="عرض الملف"><Eye className="w-3.5 h-3.5" /></button>
                    {p.status === 'waiting' && <button onClick={() => changeStatus(p.id, 'in-progress')} className="p-1.5 rounded-lg bg-teal-50 text-teal-600 hover:bg-teal-100" title="بدء الفحص"><Stethoscope className="w-3.5 h-3.5" /></button>}
                    {p.status === 'in-progress' && <button onClick={() => setDiagP(p)} className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100" title="إضافة تشخيص"><CheckCircle className="w-3.5 h-3.5" /></button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!viewP} onClose={() => setViewP(null)} title="ملف المريض" size="md">
        {viewP && <PatientViewModal patient={viewP} onClose={() => setViewP(null)} />}
      </Modal>
      <Modal open={!!diagP} onClose={() => setDiagP(null)} title="تسجيل التشخيص والعلاج" size="md">
        {diagP && <DiagnosisModal patient={diagP} onSave={saveDiagnosis} onClose={() => setDiagP(null)} />}
      </Modal>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

function DoctorHome() {
  return (
    <div className="p-6 space-y-8 fade-in">
      <div className="relative overflow-hidden rounded-3xl p-8" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>
        <div className="absolute top-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-20 -translate-x-1/4 -translate-y-1/4" style={{ background: 'white' }} />
        <div className="relative">
          <p className="text-teal-100 text-sm mb-1">مرحباً،</p>
          <h2 className="text-white text-3xl font-black mb-2">د. سارة خالد الشافعي</h2>
          <p className="text-teal-100">استشارية أمراض الأعصاب — {INITIAL_PATIENTS.length} مرضى اليوم</p>
          <div className="flex flex-wrap gap-3 mt-4">
            {[
              { label: 'انتظار', count: INITIAL_PATIENTS.filter(p => p.status === 'waiting').length, color: 'rgba(245,158,11,0.25)' },
              { label: 'جارٍ', count: INITIAL_PATIENTS.filter(p => p.status === 'in-progress').length, color: 'rgba(37,99,235,0.25)' },
              { label: 'انتهوا', count: INITIAL_PATIENTS.filter(p => p.status === 'done').length, color: 'rgba(255,255,255,0.15)' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white" style={{ background: s.color }}>
                <span className="text-lg font-black">{s.count}</span><span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'مرضى اليوم', value: '5', icon: Users, gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)', trend: 'up', trendValue: '+2' },
          { title: 'المواعيد هذا الأسبوع', value: '38', icon: Calendar, gradient: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
          { title: 'حالات طارئة', value: '2', icon: AlertTriangle, gradient: 'linear-gradient(135deg, #ef4444, #dc2626)' },
          { title: 'أسرة متاحة', value: '4', icon: Bed, gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', trend: 'up', trendValue: '+1' },
        ].map((s, i) => <StatCard key={i} {...s} index={i} />)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/doctor/today-patients" className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ background: 'rgba(20,184,166,0.1)' }}><Users className="w-6 h-6 text-teal-500" /></div>
          <h3 className="font-bold text-slate-900 mb-1">مرضى اليوم</h3>
          <p className="text-slate-400 text-sm">فحص وتشخيص وتحديث الحالات</p>
        </Link>
        <Link to="/doctor/diagnosis" className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all cursor-pointer">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3" style={{ background: 'rgba(37,99,235,0.1)' }}><ClipboardList className="w-6 h-6 text-blue-600" /></div>
          <h3 className="font-bold text-slate-900 mb-1">التشخيصات</h3>
          <p className="text-slate-400 text-sm">إضافة وعرض التشخيصات</p>
        </Link>
      </div>
    </div>
  );
}

export default function DoctorDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const user = (() => { try { return JSON.parse(sessionStorage.getItem('hospitalUser') || '{}'); } catch { return {}; } })();
  const handleLogout = () => { sessionStorage.removeItem('hospitalUser'); navigate('/role-select'); };
  const currentTitle = sidebarLinks.find(l => l.path === location.pathname)?.label || 'لوحة التحكم';

  return (
    <div className="flex min-h-screen font-cairo" dir="rtl">
      <aside className="sidebar hidden md:flex flex-col" style={{ width: '260px' }}>
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}><HeartPulse className="w-5 h-5 text-white" /></div>
          <div><div className="text-white font-bold text-sm">مستشفى الشفاء</div><div className="text-slate-400 text-xs">بوابة الطبيب</div></div>
        </div>
        <div className="mx-4 mt-4 p-3 rounded-xl" style={{ background: 'rgba(20,184,166,0.15)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>{user.name?.charAt(0) || 'ط'}</div>
            <div><div className="text-white text-sm font-semibold truncate max-w-36">{user.name}</div><div className="text-teal-300 text-xs">طبيب</div></div>
          </div>
        </div>
        <nav className="flex-1 p-3 mt-2">
          {sidebarLinks.map((item, i) => {
            const isActive = location.pathname === item.path;
            return <Link key={i} to={item.path} className={`sidebar-item ${isActive ? 'active' : ''}`} style={isActive ? { borderColor: '#14b8a6' } : {}}><item.icon className="w-5 h-5" style={{ color: isActive ? '#14b8a6' : undefined }} /><span>{item.label}</span></Link>;
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"><LogOut className="w-5 h-5" /><span>خروج</span></button>
        </div>
      </aside>
      <button onClick={() => setMobileMenu(true)} className="fixed top-4 right-4 z-50 md:hidden w-11 h-11 rounded-xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}><Menu className="w-5 h-5 text-white" /></button>
      <main className="flex-1 min-h-screen" style={{ background: 'linear-gradient(135deg, #f0fdfa, #e8f4fd, #f1f5f9)', marginRight: '260px' }} id="doc-main">
        <Topbar title={currentTitle} roleColor="#14b8a6" />
        <Routes>
          <Route index element={<DoctorHome />} />
          <Route path="dashboard" element={<DoctorHome />} />
          <Route path="today-patients" element={<TodayPatients />} />
          <Route path="diagnosis" element={<TodayPatients />} />
          <Route path="schedule" element={
            <div className="p-6">
              <div className="section-header"><div className="section-header-line" style={{ background: 'linear-gradient(180deg, #14b8a6, #0d9488)' }} /><h3 className="text-xl font-bold">الجدول الأسبوعي</h3></div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {schedule.map((day, i) => (
                  <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="text-center mb-4"><div className="font-black text-slate-900">{day.day}</div><div className="text-slate-400 text-xs">{day.date}</div></div>
                    <div className="text-center"><div className="text-3xl font-black mb-1" style={{ color: '#14b8a6' }}>{day.booked}/{day.slots}</div><div className="text-slate-400 text-xs">محجوز</div></div>
                    <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(day.booked / day.slots) * 100}%`, background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }} /></div>
                  </div>
                ))}
              </div>
            </div>
          } />
          <Route path="beds" element={
            <div className="p-6">
              <div className="section-header"><div className="section-header-line" style={{ background: 'linear-gradient(180deg, #14b8a6, #0d9488)' }} /><h3 className="text-xl font-bold">الأسرة المتاحة</h3></div>
              <div className="flex gap-4 mb-6 flex-wrap">
                {[{ label: 'مشغولة', count: 14, color: '#ef4444' }, { label: 'متاحة', count: 4, color: '#14b8a6' }, { label: 'صيانة', count: 2, color: '#f59e0b' }].map((s, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 shadow-sm border border-slate-100"><div className="w-4 h-4 rounded-full" style={{ background: s.color }} /><span className="text-slate-700 font-medium text-sm">{s.label}</span><span className="text-2xl font-black text-slate-900">{s.count}</span></div>
                ))}
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
                {Array.from({ length: 20 }, (_, i) => ({ number: i + 1, status: i < 14 ? 'occupied' : i < 18 ? 'available' : 'maintenance' })).map(bed => (
                  <div key={bed.number} className="aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-105 shadow-sm text-white font-bold text-sm"
                    style={{ background: bed.status === 'occupied' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : bed.status === 'available' ? 'linear-gradient(135deg, #14b8a6, #0d9488)' : 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                    <Bed className="w-4 h-4 mb-1 opacity-80" />{bed.number}
                  </div>
                ))}
              </div>
            </div>
          } />
          <Route path="risk" element={<TodayPatients />} />
          <Route path="profile" element={
            <div className="p-6">
              <div className="section-header"><div className="section-header-line" style={{ background: 'linear-gradient(180deg, #14b8a6, #0d9488)' }} /><h3 className="text-xl font-bold">ملفي الشخصي</h3></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100">
                  <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-3xl font-black mx-auto mb-4 shadow-xl" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>س</div>
                  <h3 className="text-xl font-black text-slate-900">د. سارة خالد الشافعي</h3>
                  <p className="text-slate-500 text-sm mb-4">استشارية أمراض الأعصاب</p>
                  <div className="flex justify-center gap-2"><span className="badge-success">نشطة</span><span className="badge-info">متاحة</span></div>
                </div>
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-4">البيانات المهنية</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'الاسم', value: 'د. سارة خالد الشافعي' },
                      { label: 'التخصص', value: 'أمراض الأعصاب' },
                      { label: 'رقم الترخيص', value: 'EG-HEA-1892' },
                      { label: 'سنوات الخبرة', value: '12 سنة' },
                      { label: 'العيادة', value: 'عيادة الأعصاب 3' },
                      { label: 'الجدول', value: 'الأحد - الثلاثاء - الخميس' },
                      { label: 'رقم الهاتف', value: '01112345678' },
                      { label: 'سعر الكشف', value: '450 ج.م' },
                    ].map((f, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-50"><p className="text-slate-400 text-xs mb-1">{f.label}</p><p className="text-slate-800 font-medium text-sm">{f.value}</p></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <style>{`@media (max-width: 768px) { #doc-main { margin-right: 0 !important; } }`}</style>
    </div>
  );
}