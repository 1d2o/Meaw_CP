/**
 * Maew Cosplay - Shared Configuration, Data Store & Utilities
 * Loaded as a classic script so it works over both file:// and http(s)://
 */
(function (global) {
    'use strict';

    const STORAGE_KEYS = {
        PRODUCTS: 'maew_cosplay_products_v1',
        SETTINGS: 'maew_cosplay_settings_v1',
        BOOKINGS: 'maew_cosplay_bookings_v1',
        BOOKING_REQUESTS: 'maew_cosplay_booking_requests_v1',
        CUSTOMERS: 'maew_cosplay_customers_v1',
        EXPENSES: 'maew_cosplay_expenses_v1',
        AVAILABILITY: 'maew_cosplay_availability_v1',
        ADMIN_SESSION: 'maew_cosplay_admin_session_v1',
        ADMIN_EMAIL: 'maew_cosplay_admin_email_v1',
        ADMIN_PASSCODE: 'maew_cosplay_admin_passcode_v1',
        ADMIN_TOTP_SECRET: 'maew_cosplay_admin_totp_secret_v1'
    };

    const DEFAULT_ADMIN_EMAIL = 'adayahc11@gmail.com';
    const DEFAULT_ADMIN_PASSCODE = 'Maew@2026';

    const CATEGORIES = [
        { id: 'ทั้งหมด', label: 'ทั้งหมด', icon: 'sparkles' },
        { id: 'ชุดพร้อมคอส', label: 'ชุดพร้อมคอส', icon: 'shirt' },
        { id: 'แยกวิก', label: 'แยกวิก', icon: 'scissors' },
        { id: 'แยกชุด', label: 'แยกชุด', icon: 'ribbon' },
        { id: 'แยกพร็อพ', label: 'แยกพร็อพ', icon: 'wand-sparkles' },
        { id: 'พร็อพเสริม', label: 'พร็อพเสริม', icon: 'cat' }
    ];

    const PRODUCT_STATUSES = ['พร้อมเช่า', 'ติดเช่า', 'กำลังซักรีด'];
    const BOOKING_STATUSES = ['จองแล้ว', 'รับชุดแล้ว', 'คืนแล้ว', 'ยกเลิก'];

    const DEFAULT_SETTINGS = {
        storeName: 'Maew Cosplay',
        tagline: 'ร้านเช่าชุดคอสเพลย์ วิก & พร็อพน่ารักๆ',
        welcomeTitle: 'ยินดีต้อนรับสู่คลังชุดคอสเพลย์ Maew Cosplay',
        tiktok: '@maewcosplay',
        tiktokUrl: 'https://www.tiktok.com/@maewcosplay',
        lineId: 'maewcosplay',
        googleSheetWebhookUrl: '',
        googleSheetAutoSync: false,
        promptpayId: '',
        lineWebhookUrl: '',
        rentalRules:
            '1. แจ้งชื่อชุดและวันที่ต้องการใช้งานทาง LINE เพื่อเช็คคิวว่าง\n' +
            '2. ชำระค่าเช่า + ค่ามัดจำชุด (ได้คืนเต็มจำนวนเมื่อคืนชุดสภาพปกติ)\n' +
            '3. ระยะเวลาเช่ามาตรฐาน 3 วัน (นับจากวันที่ได้รับชุด)\n' +
            '4. ห้ามตัดแต่ง/ย้อมสีวิก และห้ามซักชุดด้วยเครื่องซักผ้า (ทางร้านบริการซักรีดให้ฟรี)'
    };

    const DEFAULT_PRODUCTS = [
        {
            id: 'cos-001',
            name: 'ชุดเมดฟ้าพาสเทล (Pastel Sky Maid) พร้อมวิก',
            category: 'ชุดพร้อมคอส',
            size: 'ไซส์ M',
            price: '390 บาท / 3 วัน',
            deposit: '300 บาท',
            status: 'พร้อมเช่า',
            image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80',
            images: ['https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80'],
            description:
                'เซ็ตชุดพร้อมคอสครบเซ็ต\n• สัดส่วน: อก 32-35 นิ้ว / เอว 25-28 นิ้ว\n• สิ่งที่ได้รับ: ชุดเดรสเมดลูกไม้สีฟ้าพาสเทล + ผ้ากันเปื้อน + ที่คาดผมหูแมว + วิกผมจัดทรงแล้ว\n• ผ้านุ่มฟู ใส่ถ่ายรูปขึ้นกล้องมากค่ะ',
            createdAt: 1700000001
        },
        {
            id: 'cos-002',
            name: 'วิกผมทวินเทลสีเงินประกายฟ้า (จัดทรงพร้อมใส่)',
            category: 'แยกวิก',
            size: 'ฟรีไซส์',
            price: '150 บาท / 3 วัน',
            deposit: '200 บาท',
            status: 'พร้อมเช่า',
            image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=800&q=80',
            images: ['https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=800&q=80'],
            description:
                'วิกไหมทนความร้อนเกรดพรีเมียม ไม่เงาหลอกตา\n• สี: เงินอมฟ้าพาสเทล (Silver Ice Blue)\n• สิ่งที่ได้รับ: วิกตัวหลัก + กิ๊บหนีบทวินเทล 2 ข้าง + เน็ตคลุมผมฟรี\n• จัดทรงหน้าม้าซีทรูเรียบร้อยแล้ว',
            createdAt: 1700000002
        },
        {
            id: 'cos-003',
            name: 'ชุดนักเรียนญี่ปุ่นกะลาสี (Seifuku Pastel Blue)',
            category: 'แยกชุด',
            size: 'ไซส์ S-M',
            price: '250 บาท / 3 วัน',
            deposit: '200 บาท',
            status: 'พร้อมเช่า',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
            images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'],
            description:
                'เฉพาะชุดนักเรียนญี่ปุ่นปกกะลาสีขอบขาว\n• สัดส่วน: อก 32-34 นิ้ว / เอว 24-27 นิ้ว กระโปรงจีบรอบตัว\n• สิ่งที่ได้รับ: เสื้อ + กระโปรง + โบว์ผูกคอสีฟ้าพาสเทล\n• เหมาะสำหรับใส่ถ่ายรูปคาเฟ่หรือคอสตัวละครแนวโรงเรียน',
            createdAt: 1700000003
        },
        {
            id: 'cos-004',
            name: 'คทาเวทมนตร์ปีกนางฟ้า (Magical Star Wand)',
            category: 'แยกพร็อพ',
            size: 'ยาว 65 ซม.',
            price: '180 บาท / 3 วัน',
            deposit: '200 บาท',
            status: 'พร้อมเช่า',
            image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
            images: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80'],
            description:
                'พร็อพคทาเวทมนตร์งานแฮนด์เมด น้ำหนักเบา ถือถ่ายรูปง่าย\n• ตกแต่งด้วยคริสตัลและปีกสีขาวมุก\n• มีปุ่มเปิดไฟ LED ตรงหัวคทาได้ (แถมถ่านให้พร้อมใช้งาน)',
            createdAt: 1700000004
        },
        {
            id: 'cos-005',
            name: 'เซ็ตที่คาดผมหูแมวกระดิ่ง + โช้คเกอร์ลูกไม้',
            category: 'พร็อพเสริม',
            size: 'ฟรีไซส์',
            price: '80 บาท / 3 วัน',
            deposit: '100 บาท',
            status: 'พร้อมเช่า',
            image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
            images: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80'],
            description:
                'พร็อพเสริมเพิ่มความน่ารักให้ชุดคอสเพลย์\n• สิ่งที่ได้รับ: ที่คาดผมหูแมวขนฟูสีขาว-ฟ้า + โช้คเกอร์กระดิ่งกรุ๊งกริ๊ง + ถุงมืออุ้งเท้าแมว\n• สามารถเช่าเพิ่มคู่กับชุดหลักได้ในราคาพิเศษ',
            createdAt: 1700000005
        }
    ];

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function parsePriceNumber(priceStr) {
        if (typeof priceStr === 'number' && !isNaN(priceStr)) return priceStr;
        const str = String(priceStr || '').replace(/,/g, '');
        const bahtMatch = str.match(/(\d+)\s*บาท/);
        if (bahtMatch) return parseInt(bahtMatch[1], 10);
        const anyMatch = str.match(/\d+/);
        return anyMatch ? parseInt(anyMatch[0], 10) : 0;
    }

    function getProductImages(product) {
        if (!product) return ['https://placehold.co/600x800/E0F4FF/334B5E?text=Maew+Cosplay'];
        const list = [];
        if (product.image) list.push(product.image);
        if (Array.isArray(product.images)) {
            product.images.forEach((url) => {
                if (url && !list.includes(url)) list.push(url);
            });
        }
        return list.length > 0 ? list : ['https://placehold.co/600x800/E0F4FF/334B5E?text=Maew+Cosplay'];
    }

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (e) {
                // fallback below
            }
        }
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (err) {
            console.error('Copy failed', err);
        }
        document.body.removeChild(textarea);
        return ok;
    }

    function showToast(message, type) {
        type = type || 'info';
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        const colors =
            type === 'success'
                ? 'bg-white border-emerald-300 text-pastel-text'
                : type === 'error'
                  ? 'bg-white border-rose-300 text-rose-600'
                  : 'bg-white border-pastel-main text-pastel-text';

        const icon =
            type === 'success'
                ? '<span class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><i data-lucide="check" class="w-3.5 h-3.5"></i></span>'
                : type === 'error'
                  ? '<span class="w-6 h-6 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center shrink-0"><i data-lucide="alert-circle" class="w-3.5 h-3.5"></i></span>'
                  : '<span class="w-6 h-6 rounded-full bg-pastel-light text-pastel-deep flex items-center justify-center shrink-0"><i data-lucide="paw-print" class="w-3.5 h-3.5"></i></span>';

        toast.className =
            'pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl border-2 shadow-kawaii text-xs sm:text-sm font-semibold transition-all duration-300 transform translate-y-0 ' +
            colors;
        toast.innerHTML = icon + '<span>' + escapeHtml(message) + '</span>';

        container.appendChild(toast);
        if (global.lucide) global.lucide.createIcons();

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-8px)';
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }

    function getLocalProducts() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {
            console.warn('Failed to read local products:', e);
        }
        const seeded = DEFAULT_PRODUCTS.map((p) => ({ ...p }));
        saveLocalProducts(seeded);
        return seeded;
    }

    function saveLocalProducts(products) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }

    function getLocalSettings() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
            if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
        } catch (e) {
            console.warn('Failed to read local settings:', e);
        }
        const seeded = { ...DEFAULT_SETTINGS };
        saveLocalSettings(seeded);
        return seeded;
    }

    function saveLocalSettings(settings) {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    }

    function getLocalBookings() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {
            console.warn('Failed to read local bookings:', e);
        }
        return [];
    }

    function saveLocalBookings(bookings) {
        localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    }

    function getLocalAvailability() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.AVAILABILITY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {
            console.warn('Failed to read local availability:', e);
        }
        return [];
    }

    function saveLocalAvailability(slots) {
        localStorage.setItem(STORAGE_KEYS.AVAILABILITY, JSON.stringify(slots));
    }

    function getLocalList(key) {
        try {
            const raw = localStorage.getItem(key);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {}
        return [];
    }

    function saveLocalList(key, list) {
        localStorage.setItem(key, JSON.stringify(list));
    }

    // EMVCo PromptPay QR Payload Generator (Thai QR Payment)
    function crc16Ccitt(str) {
        let crc = 0xffff;
        for (let i = 0; i < str.length; i++) {
            crc ^= str.charCodeAt(i) << 8;
            for (let j = 0; j < 8; j++) {
                crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
                crc &= 0xffff;
            }
        }
        return crc.toString(16).toUpperCase().padStart(4, '0');
    }

    function tlv(tag, val) {
        const s = String(val);
        return tag + String(s.length).padStart(2, '0') + s;
    }

    function generatePromptPayPayload(rawId, amount) {
        const clean = String(rawId || '').replace(/[^0-9]/g, '');
        if (!clean) return '';
        let targetTag = '01';
        let targetVal = clean;
        if (clean.length === 10 && clean.startsWith('0')) {
            targetTag = '01';
            targetVal = '0066' + clean.slice(1);
        } else if (clean.length === 13) {
            targetTag = '02';
        } else {
            targetTag = '03';
        }
        const merchantAccount = tlv('00', 'A000000677010111') + tlv(targetTag, targetVal);
        let payload =
            tlv('00', '01') +
            tlv('01', amount && Number(amount) > 0 ? '12' : '11') +
            tlv('29', merchantAccount) +
            tlv('53', '764') +
            tlv('58', 'TH');
        if (amount && Number(amount) > 0) {
            payload += tlv('54', Number(amount).toFixed(2));
        }
        payload += '6304';
        return payload + crc16Ccitt(payload);
    }

    function isDateInRange(dateStr, startStr, endStr) {
        if (!dateStr || !startStr || !endStr) return false;
        return dateStr >= startStr && dateStr <= endStr;
    }

    function getAdminEmail() {
        try {
            return localStorage.getItem(STORAGE_KEYS.ADMIN_EMAIL) || DEFAULT_ADMIN_EMAIL;
        } catch (e) {
            return DEFAULT_ADMIN_EMAIL;
        }
    }

    function setAdminEmail(email) {
        if (email) localStorage.setItem(STORAGE_KEYS.ADMIN_EMAIL, String(email).trim());
    }

    function getAdminPasscode() {
        try {
            return localStorage.getItem(STORAGE_KEYS.ADMIN_PASSCODE) || DEFAULT_ADMIN_PASSCODE;
        } catch (e) {
            return DEFAULT_ADMIN_PASSCODE;
        }
    }

    function setAdminPasscode(newCode) {
        if (!newCode) return;
        localStorage.setItem(STORAGE_KEYS.ADMIN_PASSCODE, String(newCode));
    }

    // ==========================================
    // RFC 6238 TOTP (Google Authenticator / Authy)
    // ==========================================
    const BASE32_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

    function generateTotpSecret(length) {
        length = length || 20;
        const bytes = new Uint8Array(length);
        crypto.getRandomValues(bytes);
        let secret = '';
        for (let i = 0; i < bytes.length; i++) {
            secret += BASE32_CHARS[bytes[i] % 32];
        }
        return secret;
    }

    function base32ToBytes(base32) {
        const clean = String(base32 || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
        let bits = '';
        for (let i = 0; i < clean.length; i++) {
            const val = BASE32_CHARS.indexOf(clean[i]);
            if (val === -1) continue;
            bits += val.toString(2).padStart(5, '0');
        }
        const bytes = new Uint8Array(Math.floor(bits.length / 8));
        for (let i = 0; i < bytes.length; i++) {
            bytes[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
        }
        return bytes;
    }

    function sha1(bytes) {
        function rol(n, c) { return (n << c) | (n >>> (32 - c)); }
        const ml = bytes.length * 8;
        const withOne = new Uint8Array(((bytes.length + 9 + 63) >> 6) << 6);
        withOne.set(bytes);
        withOne[bytes.length] = 0x80;
        const view = new DataView(withOne.buffer);
        view.setUint32(withOne.length - 4, ml >>> 0, false);
        view.setUint32(withOne.length - 8, Math.floor(ml / 0x100000000), false);

        let h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
        const w = new Uint32Array(80);
        for (let i = 0; i < withOne.length; i += 64) {
            for (let j = 0; j < 16; j++) w[j] = view.getUint32(i + j * 4, false);
            for (let j = 16; j < 80; j++) w[j] = rol(w[j - 3] ^ w[j - 8] ^ w[j - 14] ^ w[j - 16], 1);
            let a = h0, b = h1, c = h2, d = h3, e = h4;
            for (let j = 0; j < 80; j++) {
                let f, k;
                if (j < 20) { f = (b & c) | ((~b) & d); k = 0x5A827999; }
                else if (j < 40) { f = b ^ c ^ d; k = 0x6ED9EBA1; }
                else if (j < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8F1BBCDC; }
                else { f = b ^ c ^ d; k = 0xCA62C1D6; }
                const temp = (rol(a, 5) + f + e + k + w[j]) >>> 0;
                e = d; d = c; c = rol(b, 30) >>> 0; b = a; a = temp;
            }
            h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
        }
        const out = new Uint8Array(20);
        const outView = new DataView(out.buffer);
        outView.setUint32(0, h0); outView.setUint32(4, h1); outView.setUint32(8, h2); outView.setUint32(12, h3); outView.setUint32(16, h4);
        return out;
    }

    function hmacSha1(keyBytes, msgBytes) {
        let key = keyBytes;
        if (key.length > 64) key = sha1(key);
        const ipad = new Uint8Array(64).fill(0x36);
        const opad = new Uint8Array(64).fill(0x5c);
        for (let i = 0; i < key.length; i++) {
            ipad[i] ^= key[i];
            opad[i] ^= key[i];
        }
        const inner = new Uint8Array(64 + msgBytes.length);
        inner.set(ipad); inner.set(msgBytes, 64);
        const innerHash = sha1(inner);
        const outer = new Uint8Array(64 + 20);
        outer.set(opad); outer.set(innerHash, 64);
        return sha1(outer);
    }

    function generateTotpAt(secret, counter) {
        const keyBytes = base32ToBytes(secret);
        const msg = new Uint8Array(8);
        let tmp = counter;
        for (let i = 7; i >= 0; i--) {
            msg[i] = tmp & 0xff;
            tmp = Math.floor(tmp / 256);
        }
        const hash = hmacSha1(keyBytes, msg);
        const offset = hash[hash.length - 1] & 0x0f;
        const bin = ((hash[offset] & 0x7f) << 24) |
            ((hash[offset + 1] & 0xff) << 16) |
            ((hash[offset + 2] & 0xff) << 8) |
            (hash[offset + 3] & 0xff);
        return String(bin % 1000000).padStart(6, '0');
    }

    function verifyTotpCode(secret, code) {
        const cleanCode = String(code || '').replace(/\s+/g, '');
        if (!/^\d{6}$/.test(cleanCode) || !secret) return false;
        const currentStep = Math.floor(Date.now() / 1000 / 30);
        for (let delta = -1; delta <= 1; delta++) {
            if (generateTotpAt(secret, currentStep + delta) === cleanCode) return true;
        }
        return false;
    }

    function getTotpSecret() {
        try {
            if (global.MAEW_ADMIN_TOTP_SECRET) return String(global.MAEW_ADMIN_TOTP_SECRET).trim();
            return localStorage.getItem(STORAGE_KEYS.ADMIN_TOTP_SECRET) || '';
        } catch (e) {
            return '';
        }
    }

    function setTotpSecret(secret) {
        if (!secret) localStorage.removeItem(STORAGE_KEYS.ADMIN_TOTP_SECRET);
        else localStorage.setItem(STORAGE_KEYS.ADMIN_TOTP_SECRET, secret);
    }

    async function pushToGoogleSheet(webhookUrl, products, bookings) {
        if (!webhookUrl) throw new Error('ยังไม่ได้ตั้งค่า Google Apps Script URL');
        const res = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ products, bookings })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!data.ok) throw new Error(data.error || 'Sync failed');
        return data;
    }

    async function pullFromGoogleSheet(webhookUrl) {
        if (!webhookUrl) throw new Error('ยังไม่ได้ตั้งค่า Google Apps Script URL');
        const res = await fetch(webhookUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!data.ok) throw new Error(data.error || 'Pull failed');
        return data;
    }

    function getTailwindConfig() {
        return {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Prompt', 'sans-serif'],
                        kawaii: ['Mali', 'cursive']
                    },
                    colors: {
                        pastel: {
                            bg: '#F4FAFF',
                            light: '#E0F4FF',
                            main: '#B8E4FF',
                            dark: '#5BAED4',
                            deep: '#3B97C4',
                            accent: '#FFB5C2',
                            yellow: '#FFF3C4',
                            text: '#334B5E',
                            muted: '#738CA1'
                        }
                    },
                    boxShadow: {
                        kawaii: '0 10px 25px -5px rgba(91, 174, 212, 0.25), 0 8px 10px -6px rgba(91, 174, 212, 0.15)',
                        card: '0 4px 20px rgba(91, 174, 212, 0.12)'
                    }
                }
            }
        };
    }

    global.MaewShared = {
        STORAGE_KEYS,
        DEFAULT_ADMIN_EMAIL,
        DEFAULT_ADMIN_PASSCODE,
        CATEGORIES,
        PRODUCT_STATUSES,
        BOOKING_STATUSES,
        DEFAULT_SETTINGS,
        DEFAULT_PRODUCTS,
        escapeHtml,
        parsePriceNumber,
        getProductImages,
        copyToClipboard,
        showToast,
        getLocalProducts,
        saveLocalProducts,
        getLocalSettings,
        saveLocalSettings,
        getLocalBookings,
        saveLocalBookings,
        getLocalAvailability,
        saveLocalAvailability,
        getLocalList,
        saveLocalList,
        generatePromptPayPayload,
        isDateInRange,
        getAdminEmail,
        setAdminEmail,
        getAdminPasscode,
        setAdminPasscode,
        generateTotpSecret,
        verifyTotpCode,
        getTotpSecret,
        setTotpSecret,
        pushToGoogleSheet,
        pullFromGoogleSheet,
        getTailwindConfig
    };
})(window);
