/**
 * Fonnte WhatsApp API Integration
 * Docs: https://fonnte.com/api
 * 
 * For production, move this to a backend server to protect the API key.
 */

// Use Vite proxy in development to avoid CORS issues
const FONNTE_API_URL = '/api/fonnte/send';

/**
 * Send a WhatsApp message via Fonnte API
 * @param {string} phone - Target phone number (e.g., "089530718413")
 * @param {string} message - Message text to send
 * @returns {Promise<object>} - API response
 */
export const sendWhatsApp = async (phone, message) => {
  const token = localStorage.getItem('fonnte_token') || '';

  if (!token) {
    console.warn('Fonnte API token belum diatur. Pesan WA tidak terkirim.');
    return { success: false, message: 'Token Fonnte belum diatur.' };
  }

  console.log('[Fonnte] Mengirim WA ke:', phone);

  try {
    const response = await fetch(FONNTE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': token,
      },
      body: new URLSearchParams({
        target: phone,
        message: message,
      }),
    });

    const data = await response.json();
    console.log('[Fonnte] Response:', data);
    return { success: data.status, ...data };
  } catch (error) {
    console.error('[Fonnte] API Error:', error);
    return { success: false, message: 'Gagal mengirim pesan WhatsApp.' };
  }
};

/**
 * Format a booking notification message
 */
export const formatBookingMessage = (order) => {
  const itemsList = order.items.map(item => `- ${item.name} (${item.qty} ${item.unit})`).join('\n');
  
  return `*🧺 LOGOS Laundry — Pesanan Baru*

*Order ID:* ${order.id}
*Nama:* ${order.customer.name}
*No. WA:* ${order.customer.phone}
*Alamat:* ${order.customer.address}
*Catatan:* ${order.customer.notes || '-'}

*Detail Pesanan:*
${itemsList}

*Estimasi Total:* Rp ${order.total.toLocaleString()}

Pesanan Anda telah diterima! Kami akan segera memproses cucian Anda. 🙏`;
};

/**
 * Format a status update notification message
 */
export const formatStatusMessage = (orderId, customerName, newStatus) => {
  const statusEmoji = {
    'Pesanan Diterima': '📥',
    'Dalam Antrian': '📋',
    'Dijemput Kurir': '🚚',
    'Proses Cuci': '🫧',
    'Proses Setrika': '👕',
    'Siap Diantar': '📦',
    'Selesai': '✅',
  };

  const emoji = statusEmoji[newStatus] || '📌';

  return `*🧺 LOGOS Laundry — Update Status*

Halo *${customerName}*,

Pesanan *${orderId}* Anda telah diperbarui:

${emoji} *Status: ${newStatus}*

${newStatus === 'Selesai' ? 'Cucian Anda sudah selesai dan siap! Terima kasih telah menggunakan jasa kami. 🙏' : 'Kami akan terus mengupdate status cucian Anda.'}

_LOGOS Laundry — Bersih, Rapi, Tepat Waktu_`;
};
