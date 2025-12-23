import { useState } from 'react';
import { buildPayload } from '../utils/qrPayloadBuilder';
import QRPreview from './QRPreview';

function QRForm() {
  const [type, setType] = useState('text');
  const [value, setValue] = useState('');
  const [level, setLevel] = useState('M');

  const payload = buildPayload(type, value);

  return (
    <div className='row g-4'>
      <div className='col-lg-5'>
        <div className='card shadow-lg rounded-4'>
          <div className='card-body p-4'>
            <h5 className='fw-semibold mb-4'>QR Configuration</h5>

            <div className='mb-3'>
              <label className='form-label text-secondary'>QR Type</label>
              <select className='form-select' value={type} onChange={(e) => setType(e.target.value)}>
                <option value='text'>Text / URL</option>
                <option value='email'>Email</option>
                <option value='phone'>Phone</option>
                <option value='sms'>SMS</option>
              </select>
            </div>

            <div className='mb-3'>
              <label className='form-label text-secondary'>Content</label>
              <textarea
                className='form-control'
                rows='4'
                placeholder='Enter content here'
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>

            <div>
              <label className='form-label text-secondary'>Error Correction</label>
              <select className='form-select' value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value='L'>Low</option>
                <option value='M'>Medium</option>
                <option value='Q'>Quartile</option>
                <option value='H'>High</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className='col-lg-7'>
        <QRPreview value={payload} level={level} />
      </div>
    </div>
  );
}

export default QRForm;
