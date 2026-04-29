import { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User, Calendar, FileText, Heart, Activity, Clock,
  Star, Pill, LayoutDashboard, Upload,
  LogOut, HeartPulse, Search, CheckCircle,
  Droplets, Menu, X, Eye, PlusCircle
} from 'lucide-react';
import Topbar from '../../components/hospital/Topbar';
import StatCard from '../../components/hospital/StatCard';
import Modal from '../../components/hospital/Modal';
import ConfirmDialog from '../../components/hospital/ConfirmDialog';
import { ToastContainer } from '../../components/hospital/Toast';
import { useToast } from '../../hooks/useToast';

const sidebarLinks = [
  { icon: LayoutDashboard, label: 'لوحة التحكم', path: '/patient/dashboard' },
  { icon: Calendar, label: 'مواعيدي', path: '/patient/appointments' },
  { icon: FileText, label: 'السجل الطبي', path: '/patient/medical-history' },
  { icon: Upload, label: 'رفع الملفات', path: '/patient/uploads' },
  { icon: Droplets, label: 'التبرع بالدم', path: '/patient/blood-donation' },
  { icon: User, label: 'الملف الشخصي', path: '/patient/profile' },
];

const appointments = [
  { doctor: 'د. أحمد السيد', specialty: 'قلب وأوعية', date: 'الخميس 24 أبريل', time: '10:30 ص', status: 'confirmed', avatar: 'أ' },
  { doctor: 'د. سارة العمري', specialty: 'أعصاب', date: 'الاثنين 28 أبريل', time: '2:00 م', status: 'pending', avatar: 'س' },
];

const medHistory = [
  { date: '15 مارس 2025', diagnosis: 'التهاب رئوي', doctor: 'د. خالد الرحيمي', status: 'متعافٍ' },
  { date: '5 يناير 2025', diagnosis: 'ضغط دم مرتفع', doctor: 'د. أحمد السيد', status: 'تحت المتابعة' },
  { date: '20 أكتوبر 2024', diagnosis: 'كسر في اليد', doctor: 'د. عمر الحارثي', status: 'متعافٍ' },
];

function DashboardHome() {
  return (
    <div className="p-6 space-y-8 fade-in">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-3xl p-8"
        style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}>
        <div className="absolute top-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-20"
          style={{ background: 'white', transform: 'translate(-30%, -30%)' }} />
        <div className="relative">
          <p className="text-blue-100 text-sm mb-1">أهلاً بك،</p>
          <h2 className="text-white text-3xl font-black mb-2">أحمد محمد</h2>
          <p className="text-blue-100">لديك موعدان هذا الأسبوع</p>
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2">
              <Heart className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">فصيلة الدم: A+</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2">
              <Activity className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">آخر فحص: 15 مارس</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'المواعيد القادمة', value: '2', icon: Calendar, gradient: 'linear-gradient(135deg, #2563eb, #3b82f6)', trend: 'up', trendValue: '+1' },
          { title: 'الزيارات الكلية', value: '14', icon: Activity, gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)', trend: 'up', trendValue: '+3' },
          { title: 'الأدوية الحالية', value: '3', icon: Pill, gradient: 'linear-gradient(135deg, #f59e0b, #d97706)' },
          { title: 'التقارير المرفوعة', value: '7', icon: FileText, gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', trend: 'up', trendValue: '+2' },
        ].map((s, i) => <StatCard key={i} {...s} index={i} />)}
      </div>

      {/* Upcoming Appointments */}
      <div>
        <div className="section-header">
          <div className="section-header-line" />
          <h3 className="text-xl font-bold text-slate-900">المواعيد القادمة</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.map((appt, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}>
                  {appt.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">{appt.doctor}</h4>
                  <p className="text-slate-500 text-sm">{appt.specialty}</p>
                </div>
                <span className={appt.status === 'confirmed' ? 'badge-success' : 'badge-warning'}>
                  {appt.status === 'confirmed' ? 'مؤكد' : 'قيد الانتظار'}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  {appt.date}
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Clock className="w-4 h-4" />
                  {appt.time}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Medical History */}
      <div>
        <div className="section-header">
          <div className="section-header-line" />
          <h3 className="text-xl font-bold text-slate-900">السجل الطبي الأخير</h3>
        </div>
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
          <table className="hospital-table">
            <thead>
              <tr>
                <th>التاريخ</th>
                <th>التشخيص</th>
                <th>الطبيب</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {medHistory.map((h, i) => (
                <tr key={i}>
                  <td className="text-slate-500 text-sm">{h.date}</td>
                  <td className="font-medium text-slate-800">{h.diagnosis}</td>
                  <td className="text-slate-600">{h.doctor}</td>
                  <td>
                    <span className={h.status === 'متعافٍ' ? 'badge-success' : 'badge-warning'}>{h.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AppointmentsPage() {
  const [filter, setFilter] = useState('all');
  const { toasts, addToast, removeToast } = useToast();
  const [bookOpen, setBookOpen] = useState(false);
  const [cancelAppt, setCancelAppt] = useState(null);
  const [allAppts, setAllAppts] = useState([
    ...appointments,
    { id: 99, doctor: 'د. فاطمة الزهراء', specialty: 'طب أطفال', date: 'الأربعاء 2 مايو', time: '11:00 ص', status: 'cancelled', avatar: 'ف' },
  ]);
  const [bookForm, setBookForm] = useState({ doctor: '', specialty: '', date: '', time: '' });
  const filtered = filter === 'all' ? allAppts : allAppts.filter(a => a.status === filter);

  const handleBook = (e) => {
    e.preventDefault();
    const newAppt = { id: Date.now(), doctor: bookForm.doctor || 'د. أحمد محمود', specialty: bookForm.specialty || 'قلب', date: bookForm.date, time: bookForm.time, status: 'pending', avatar: 'د' };
    setAllAppts(prev => [newAppt, ...prev]);
    setBookOpen(false);
    setBookForm({ doctor: '', specialty: '', date: '', time: '' });
    addToast('تم تقديم طلب الحجز بنجاح ✓', 'success');
  };
  const handleCancel = () => {
    setAllAppts(prev => prev.map(a => a.id === cancelAppt.id ? { ...a, status: 'cancelled' } : a));
    addToast('تم إلغاء الموعد', 'warning');
  };

  return (
    <div className="p-6 space-y-6 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="section-header mb-0"><div className="section-header-line" /><h3 className="text-xl font-bold text-slate-900">مواعيدي</h3></div>
        <div className="flex gap-2 flex-wrap">
          {[{ v: 'all', l: 'الكل' }, { v: 'confirmed', l: 'مؤكد' }, { v: 'pending', l: 'انتظار' }, { v: 'cancelled', l: 'ملغي' }].map(f => (
            <button key={f.v} onClick={() => setFilter(f.v)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f.v ? 'text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200'}`} style={filter === f.v ? { background: 'linear-gradient(135deg, #2563eb, #14b8a6)' } : {}}>{f.l}</button>
          ))}
          <button onClick={() => setBookOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium" style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}><PlusCircle className="w-4 h-4" />حجز جديد</button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((appt, i) => (
          <div key={appt.id || i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg" style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}>{appt.avatar}</div>
              <div className="flex-1"><h4 className="font-bold text-slate-900">{appt.doctor}</h4><p className="text-slate-500 text-sm">{appt.specialty}</p></div>
              <span className={appt.status === 'confirmed' ? 'badge-success' : appt.status === 'cancelled' ? 'badge-danger' : 'badge-warning'}>{appt.status === 'confirmed' ? 'مؤكد' : appt.status === 'cancelled' ? 'ملغي' : 'انتظار'}</span>
            </div>
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-50 text-sm text-slate-500">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{appt.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{appt.time}</span>
            </div>
            {appt.status !== 'cancelled' && (
              <div className="flex gap-2 mt-3">
                <button onClick={() => setCancelAppt(appt)} className="flex-1 py-2 rounded-xl text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors">إلغاء الموعد</button>
                <button onClick={() => addToast('تم تأكيد حضورك ✓', 'success')} className="flex-1 py-2 rounded-xl text-sm font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">تأكيد الحضور</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal open={bookOpen} onClose={() => setBookOpen(false)} title="حجز موعد جديد" size="sm">
        <form className="p-6 space-y-4" onSubmit={handleBook}>
          <div><label className="block text-slate-600 text-sm font-semibold mb-1">اسم الطبيب</label><input value={bookForm.doctor} onChange={e => setBookForm(p => ({ ...p, doctor: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 outline-none focus:border-blue-400 font-cairo" placeholder="د. اسم الطبيب" /></div>
          <div><label className="block text-slate-600 text-sm font-semibold mb-1">التخصص</label><input value={bookForm.specialty} onChange={e => setBookForm(p => ({ ...p, specialty: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 outline-none focus:border-blue-400 font-cairo" placeholder="القسم الطبي" /></div>
          <div><label className="block text-slate-600 text-sm font-semibold mb-1">التاريخ</label><input required type="date" value={bookForm.date} onChange={e => setBookForm(p => ({ ...p, date: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 outline-none focus:border-blue-400 font-cairo" /></div>
          <div><label className="block text-slate-600 text-sm font-semibold mb-1">الوقت</label><input required type="time" value={bookForm.time} onChange={e => setBookForm(p => ({ ...p, time: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 outline-none focus:border-blue-400 font-cairo" /></div>
          <div className="flex gap-3"><button type="button" onClick={() => setBookOpen(false)} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold font-cairo">إلغاء</button><button type="submit" className="flex-1 py-3 rounded-xl text-white font-bold font-cairo" style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}>تأكيد الحجز</button></div>
        </form>
      </Modal>
      <ConfirmDialog open={!!cancelAppt} onClose={() => setCancelAppt(null)} onConfirm={handleCancel} title="إلغاء الموعد" message={`هل أنت متأكد من إلغاء موعد ${cancelAppt?.doctor}؟`} confirmLabel="تأكيد الإلغاء" />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="p-6 fade-in">
      <div className="section-header">
        <div className="section-header-line" />
        <h3 className="text-xl font-bold text-slate-900">الملف الشخصي</h3>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
          <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-3xl font-black mx-auto mb-4 shadow-xl"
            style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}>أ</div>
          <h3 className="text-xl font-black text-slate-900">أحمد محمد السيد</h3>
          <p className="text-slate-500 text-sm mb-4">مريض مسجل</p>
          <div className="flex justify-center gap-3">
            <span className="badge-info">A+ دم</span>
            <span className="badge-success">نشط</span>
          </div>
        </div>
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-900 mb-5">المعلومات الشخصية</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'الاسم الكامل', value: 'أحمد محمد السيد' },
              { label: 'رقم الهوية', value: '1234567890' },
              { label: 'تاريخ الميلاد', value: '15 مارس 1990' },
              { label: 'رقم الهاتف', value: '+966 55 123 4567' },
              { label: 'البريد الإلكتروني', value: 'patient@alshifa.com' },
              { label: 'فصيلة الدم', value: 'A+' },
              { label: 'الوزن', value: '75 كجم' },
              { label: 'الطول', value: '175 سم' },
            ].map((f, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50">
                <p className="text-slate-400 text-xs mb-1">{f.label}</p>
                <p className="text-slate-800 font-medium text-sm">{f.value}</p>
              </div>
            ))}
          </div>
          <button className="btn-primary-hospital mt-6 flex items-center gap-2">
            <User className="w-4 h-4" />تعديل البيانات
          </button>
        </div>
      </div>
    </div>
  );
}

function UploadsPage() {
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState(null);
  const { toasts, addToast, removeToast } = useToast();

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    const mapped = selected.map(f => ({ name: f.name, size: (f.size / 1024).toFixed(1) + ' KB', type: f.type, url: URL.createObjectURL(f), date: new Date().toLocaleDateString('ar-EG') }));
    setFiles(prev => [...prev, ...mapped]);
    addToast(`تم رفع ${selected.length} ملف بنجاح ✓`, 'success');
    e.target.value = '';
  };

  return (
    <div className="p-6 fade-in">
      <div className="section-header"><div className="section-header-line" /><h3 className="text-xl font-bold">رفع الملفات الطبية</h3></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block bg-white rounded-2xl p-8 text-center border-2 border-dashed border-slate-200 shadow-sm cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all">
            <Upload className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h4 className="text-lg font-bold text-slate-700 mb-2">اسحب الملفات هنا</h4>
            <p className="text-slate-400 text-sm mb-4">أو انقر لاختيار الملفات</p>
            <span className="inline-flex items-center gap-2 btn-primary-hospital text-sm"><Upload className="w-4 h-4" />اختر ملفاً</span>
            <input type="file" multiple accept="image/*,.pdf" className="hidden" onChange={handleFileChange} />
          </label>
          <p className="text-slate-400 text-xs text-center mt-3">يدعم: PDF، JPG، PNG، JPEG</p>
        </div>
        <div>
          <h4 className="font-bold text-slate-900 mb-4">الملفات المرفوعة ({files.length})</h4>
          {files.length === 0 ? (
            <div className="text-center py-12 text-slate-300"><FileText className="w-12 h-12 mx-auto mb-3" /><p>لا توجد ملفات مرفوعة بعد</p></div>
          ) : (
            <div className="space-y-3">
              {files.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    {f.type.startsWith('image/') ? <span className="text-xl">🖼️</span> : <FileText className="w-5 h-5 text-blue-500" />}
                  </div>
                  <div className="flex-1 min-w-0"><p className="font-medium text-slate-800 text-sm truncate">{f.name}</p><p className="text-slate-400 text-xs">{f.size} — {f.date}</p></div>
                  {f.type.startsWith('image/') && <button onClick={() => setPreview(f.url)} className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"><Eye className="w-4 h-4" /></button>}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {preview && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4" onClick={() => setPreview(null)}>
          <img src={preview} alt="preview" className="max-w-full max-h-full rounded-2xl shadow-2xl" />
        </div>
      )}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

function BloodDonation() {
  return (
    <div className="p-6 fade-in">
      <div className="section-header">
        <div className="section-header-line" />
        <h3 className="text-xl font-bold text-slate-900">التبرع بالدم</h3>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: 'rgba(239,68,68,0.1)' }}>
            <Droplets className="w-8 h-8 text-red-500" />
          </div>
          <h4 className="text-xl font-bold text-slate-900 mb-2">سجل تبرعاتك</h4>
          <p className="text-slate-500 text-sm mb-6">أنت تنقذ حياة بكل تبرع. سجل تبرعاتك وتتبع سجلك الطبي.</p>
          <div className="space-y-3 mb-6">
            <div className="p-3 rounded-xl bg-red-50 flex items-center justify-between">
              <span className="text-slate-700 text-sm font-medium">آخر تبرع</span>
              <span className="text-red-600 font-bold text-sm">12 يناير 2025</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 flex items-center justify-between">
              <span className="text-slate-700 text-sm font-medium">عدد التبرعات</span>
              <span className="text-slate-800 font-bold text-sm">5 تبرعات</span>
            </div>
            <div className="p-3 rounded-xl bg-green-50 flex items-center justify-between">
              <span className="text-slate-700 text-sm font-medium">التبرع القادم متاح في</span>
              <span className="text-green-600 font-bold text-sm">12 يوليو 2025</span>
            </div>
          </div>
          <button className="btn-primary-hospital w-full flex items-center justify-center gap-2">
            <Droplets className="w-4 h-4" />تسجيل تبرع جديد
          </button>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-900 mb-4">سجل التبرعات</h4>
          <div className="space-y-3">
            {[
              { date: '12 يناير 2025', type: 'دم كامل', center: 'مستشفى الشفاء' },
              { date: '15 يوليو 2024', type: 'صفائح دموية', center: 'بنك الدم المركزي' },
              { date: '10 يناير 2024', type: 'دم كامل', center: 'مستشفى الشفاء' },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-800 text-sm">{t.type}</p>
                  <p className="text-slate-400 text-xs">{t.center}</p>
                </div>
                <span className="text-slate-500 text-xs">{t.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PatientDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);

  const user = (() => {
    try { return JSON.parse(sessionStorage.getItem('hospitalUser') || '{}'); } catch { return {}; }
  })();

  const handleLogout = () => {
    sessionStorage.removeItem('hospitalUser');
    navigate('/role-select');
  };

  const currentTitle = sidebarLinks.find(l => l.path === location.pathname)?.label || 'لوحة التحكم';

  return (
    <div className="flex min-h-screen font-cairo" dir="rtl">
      {/* Sidebar */}
      <aside className="sidebar hidden md:flex flex-col" style={{ width: '260px' }}>
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}>
              <HeartPulse className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">مستشفى الشفاء</div>
              <div className="text-slate-400 text-xs">بوابة المريض</div>
            </div>
          </div>
        </div>
        {/* User */}
        <div className="mx-4 mt-4 p-3 rounded-xl" style={{ background: 'rgba(37,99,235,0.15)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold"
              style={{ background: 'linear-gradient(135deg, #2563eb, #3b82f6)' }}>
              {user.name?.charAt(0) || 'م'}
            </div>
            <div>
              <div className="text-white text-sm font-semibold truncate max-w-36">{user.name}</div>
              <div className="text-blue-300 text-xs">مريض</div>
            </div>
          </div>
        </div>
        {/* Nav */}
        <nav className="flex-1 p-3 mt-2">
          {sidebarLinks.map((item, i) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={i} to={item.path}
                className={`sidebar-item ${isActive ? 'active' : ''}`}>
                <item.icon className="w-5 h-5 flex-shrink-0" style={{ color: isActive ? '#2563eb' : undefined }} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        {/* Logout */}
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10">
            <LogOut className="w-5 h-5" /><span>خروج</span>
          </button>
        </div>
      </aside>

      {/* Mobile menu */}
      <button onClick={() => setMobileMenu(true)}
        className="fixed top-4 right-4 z-50 md:hidden w-11 h-11 rounded-xl flex items-center justify-center shadow-lg"
        style={{ background: 'linear-gradient(135deg, #2563eb, #14b8a6)' }}>
        <Menu className="w-5 h-5 text-white" />
      </button>
      {mobileMenu && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileMenu(false)} />
          <aside className="sidebar absolute right-0 top-0 flex flex-col" style={{ width: '260px' }}>
            <div className="p-4 flex justify-between items-center border-b border-white/10">
              <span className="text-white font-bold">القائمة</span>
              <button onClick={() => setMobileMenu(false)} className="text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <nav className="flex-1 p-3 mt-2">
              {sidebarLinks.map((item, i) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link key={i} to={item.path} onClick={() => setMobileMenu(false)}
                    className={`sidebar-item ${isActive ? 'active' : ''}`}>
                    <item.icon className="w-5 h-5" /><span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="p-4 border-t border-white/10">
              <button onClick={handleLogout} className="sidebar-item w-full text-red-400">
                <LogOut className="w-5 h-5" /><span>خروج</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main */}
      <main className="flex-1 min-h-screen" style={{ background: 'linear-gradient(135deg, #f1f5f9, #e8f4fd, #f0fdfa)', marginRight: '260px' }}
        id="main-content">
        <Topbar title={currentTitle} roleColor="#2563eb" />
        <div className="md:ml-0">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="appointments" element={<AppointmentsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="blood-donation" element={<BloodDonation />} />
            <Route path="medical-history" element={
              <div className="p-6">
                <div className="section-header"><div className="section-header-line" /><h3 className="text-xl font-bold">السجل الطبي</h3></div>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                  <table className="hospital-table">
                    <thead><tr><th>التاريخ</th><th>التشخيص</th><th>الطبيب</th><th>الحالة</th></tr></thead>
                    <tbody>{medHistory.map((h, i) => (
                      <tr key={i}><td>{h.date}</td><td className="font-medium">{h.diagnosis}</td><td>{h.doctor}</td>
                        <td><span className={h.status === 'متعافٍ' ? 'badge-success' : 'badge-warning'}>{h.status}</span></td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              </div>
            } />
            <Route path="uploads" element={<UploadsPage />} />
          </Routes>
        </div>
      </main>

      {/* Mobile main */}
      <style>{`@media (max-width: 768px) { #main-content { margin-right: 0 !important; } }`}</style>
    </div>
  );
}