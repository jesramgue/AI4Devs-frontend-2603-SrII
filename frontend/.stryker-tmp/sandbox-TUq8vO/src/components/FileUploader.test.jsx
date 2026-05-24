// @ts-nocheck
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import FileUploader from './FileUploader';

describe('FileUploader', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.resetAllMocks();
  });

  it('updates the selected file name and notifies onChange', () => {
    const handleChange = jest.fn();
    const handleUpload = jest.fn();

    render(<FileUploader onChange={handleChange} onUpload={handleUpload} />);

    const file = new File(['resume'], 'resume.pdf', { type: 'application/pdf' });
    fireEvent.change(screen.getByLabelText('File'), { target: { files: [file] } });

    expect(screen.getByText('Selected file: resume.pdf')).toBeInTheDocument();
    expect(handleChange).toHaveBeenCalledWith(file);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('does not upload anything when no file is selected', () => {
    render(<FileUploader onChange={jest.fn()} onUpload={jest.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Subir Archivo' }));

    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('uploads the selected file and shows success feedback', async () => {
    const handleUpload = jest.fn();
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ filePath: '/tmp/resume.pdf', fileType: 'application/pdf' }),
    });

    render(<FileUploader onChange={jest.fn()} onUpload={handleUpload} />);

    const file = new File(['resume'], 'resume.pdf', { type: 'application/pdf' });
    fireEvent.change(screen.getByLabelText('File'), { target: { files: [file] } });
    fireEvent.click(screen.getByRole('button', { name: 'Subir Archivo' }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:3010/upload',
        expect.objectContaining({
          method: 'POST',
          body: expect.any(FormData),
        }),
      );
    });

    expect(await screen.findByText('Archivo subido con éxito')).toBeInTheDocument();
    expect(handleUpload).toHaveBeenCalledWith({
      filePath: '/tmp/resume.pdf',
      fileType: 'application/pdf',
    });
  });

  it('logs an error when the upload fails', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
    });

    render(<FileUploader onChange={jest.fn()} onUpload={jest.fn()} />);

    const file = new File(['resume'], 'resume.pdf', { type: 'application/pdf' });
    fireEvent.change(screen.getByLabelText('File'), { target: { files: [file] } });
    fireEvent.click(screen.getByRole('button', { name: 'Subir Archivo' }));

    await waitFor(() => {
      expect(console.error).toHaveBeenCalledWith('Error al subir archivo:', expect.any(Error));
    });

    expect(screen.queryByText('Archivo subido con éxito')).not.toBeInTheDocument();
  });
});