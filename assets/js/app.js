const APP = {
    STORAGE_KEY: 'absen_tamu_data',
    ADMIN_KEY: 'absen_admin',

    getData() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    saveData(data) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    },

    addAbsensi(entry) {
        const data = this.getData();
        entry.id = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
        entry.tanggal = new Date().toISOString();
        data.unshift(entry);
        this.saveData(data);
        return entry;
    },

    deleteAbsensi(id) {
        let data = this.getData();
        data = data.filter(item => item.id !== id);
        this.saveData(data);
    },

    getTodayCount() {
        const data = this.getData();
        const today = new Date().toDateString();
        return data.filter(item => new Date(item.tanggal).toDateString() === today).length;
    },

    getTotalCount() {
        return this.getData().length;
    },

    getStats() {
        const data = this.getData();
        const today = new Date().toDateString();
        const todayEntries = data.filter(item => new Date(item.tanggal).toDateString() === today);
        const thisMonth = new Date().getMonth();
        const thisYear = new Date().getFullYear();
        const monthEntries = data.filter(item => {
            const d = new Date(item.tanggal);
            return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
        });

        return {
            total: data.length,
            today: todayEntries.length,
            bulanIni: monthEntries.length
        };
    },

    formatDate(isoString) {
        const d = new Date(isoString);
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return d.toLocaleDateString('id-ID', options);
    },

    formatDateShort(isoString) {
        const d = new Date(isoString);
        const options = {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return d.toLocaleDateString('id-ID', options);
    },

    getWaktu() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return now.toLocaleDateString('id-ID', options);
    },

    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        if (!container) {
            const div = document.createElement('div');
            div.id = 'toastContainer';
            div.className = 'toast-container';
            document.body.appendChild(div);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = {
            success: '&#10003;',
            error: '&#10007;',
            info: '&#9432;'
        };
        toast.innerHTML = `${icons[type] || icons.info} ${message}`;
        document.getElementById('toastContainer').appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(40px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // ===== ADMIN MANAGEMENT =====

    getAdmin() {
        const data = localStorage.getItem(this.ADMIN_KEY);
        return data ? JSON.parse(data) : null;
    },

    registerAdmin(username, password) {
        if (this.getAdmin()) return false;
        const admin = { username, password };
        localStorage.setItem(this.ADMIN_KEY, JSON.stringify(admin));
        return true;
    },

    loginAdmin(username, password) {
        const admin = this.getAdmin();
        return admin && admin.username === username && admin.password === password;
    },

    changePassword(oldPassword, newPassword) {
        const admin = this.getAdmin();
        if (!admin || admin.password !== oldPassword) return false;
        admin.password = newPassword;
        localStorage.setItem(this.ADMIN_KEY, JSON.stringify(admin));
        return true;
    },

    changeUsername(newUsername, password) {
        const admin = this.getAdmin();
        if (!admin || admin.password !== password) return false;
        if (!newUsername || newUsername.trim().length < 3) return false;
        admin.username = newUsername.trim();
        localStorage.setItem(this.ADMIN_KEY, JSON.stringify(admin));
        return true;
    },

    clearAdmin() {
        localStorage.removeItem(this.ADMIN_KEY);
    }
};
