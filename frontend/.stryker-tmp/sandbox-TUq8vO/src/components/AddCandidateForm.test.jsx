// @ts-nocheck
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AddCandidateForm from './AddCandidateForm';

jest.mock('react-datepicker', () => {
  return function MockDatePicker({ selected, onChange, placeholderText, className }) {
    return (
      <input
        aria-label={placeholderText}
        className={className}
        data-testid={placeholderText}
        placeholder={placeholderText}
        value={selected ? new Date(selected).toISOString().slice(0, 10) : ''}
        onChange={(event) => onChange(event.target.value ? new Date(`${event.target.value}T00:00:00.000Z`) : null)}
      />
    );
  };
});

jest.mock('./FileUploader', () => {
  return function MockFileUploader({ onChange, onUpload }) {
    const fileData = {
      filePath: '/tmp/cv.pdf',
      fileType: 'application/pdf',
    };

    return (
      <button
        type="button"
        onClick={() => {
          onChange(fileData);
          onUpload(fileData);
        }}
      >
        Cargar CV simulado
      </button>
    );
  };
});

const fillRequiredFields = () => {
  fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText('Apellido'), { target: { value: 'Gomez' } });
  fireEvent.change(screen.getByLabelText('Correo Electrónico'), { target: { value: 'ana@example.com' } });
  fireEvent.change(screen.getByLabelText('Teléfono'), { target: { value: '600123123' } });
  fireEvent.change(screen.getByLabelText('Dirección'), { target: { value: 'Calle Mayor 1' } });
};

describe('AddCandidateForm', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('adds, updates and removes education and work experience sections', () => {
    render(<AddCandidateForm />);

    fireEvent.click(screen.getByRole('button', { name: 'Añadir Educación' }));
    fireEvent.change(screen.getByPlaceholderText('Institución'), { target: { value: 'UPM' } });
    fireEvent.change(screen.getByPlaceholderText('Título'), { target: { value: 'Ingeniería Informática' } });
    fireEvent.change(screen.getByTestId('Fecha de Inicio'), { target: { value: '2024-01-10' } });
    fireEvent.change(screen.getByTestId('Fecha de Fin'), { target: { value: '2024-06-10' } });

    expect(screen.getByPlaceholderText('Institución')).toHaveValue('UPM');
    expect(screen.getByPlaceholderText('Título')).toHaveValue('Ingeniería Informática');
    expect(screen.getByTestId('Fecha de Inicio')).toHaveValue('2024-01-10');
    expect(screen.getByTestId('Fecha de Fin')).toHaveValue('2024-06-10');

    fireEvent.click(screen.getByRole('button', { name: /Eliminar/i }));

    expect(screen.queryByPlaceholderText('Institución')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Añadir Experiencia Laboral' }));
    fireEvent.change(screen.getByPlaceholderText('Empresa'), { target: { value: 'Acme' } });
    fireEvent.change(screen.getByPlaceholderText('Puesto'), { target: { value: 'Frontend Engineer' } });

    expect(screen.getByPlaceholderText('Empresa')).toHaveValue('Acme');
    expect(screen.getByPlaceholderText('Puesto')).toHaveValue('Frontend Engineer');
  });

  it('submits a formatted payload and shows success feedback', async () => {
    global.fetch.mockResolvedValue({
      status: 201,
    });

    render(<AddCandidateForm />);

    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: 'Cargar CV simulado' }));

    fireEvent.click(screen.getByRole('button', { name: 'Añadir Educación' }));
    fireEvent.change(screen.getByPlaceholderText('Institución'), { target: { value: 'UPM' } });
    fireEvent.change(screen.getByPlaceholderText('Título'), { target: { value: 'Ingeniería Informática' } });
    fireEvent.change(screen.getByTestId('Fecha de Inicio'), { target: { value: '2024-01-10' } });
    fireEvent.change(screen.getByTestId('Fecha de Fin'), { target: { value: '2024-06-10' } });

    fireEvent.click(screen.getByRole('button', { name: 'Añadir Experiencia Laboral' }));
    fireEvent.change(screen.getByPlaceholderText('Empresa'), { target: { value: 'Acme' } });
    fireEvent.change(screen.getByPlaceholderText('Puesto'), { target: { value: 'Frontend Engineer' } });

    const [workStartDate, workEndDate] = screen.getAllByTestId('Fecha de Inicio').slice(1).concat(screen.getAllByTestId('Fecha de Fin').slice(1));
    fireEvent.change(workStartDate, { target: { value: '2022-03-01' } });
    fireEvent.change(workEndDate, { target: { value: '2024-04-01' } });

    fireEvent.click(screen.getByRole('button', { name: 'Enviar' }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        }),
      );
    });

    const [, requestInit] = global.fetch.mock.calls[0];
    const body = JSON.parse(requestInit.body);

    expect(body).toMatchObject({
      firstName: 'Ana',
      lastName: 'Gomez',
      email: 'ana@example.com',
      phone: '600123123',
      address: 'Calle Mayor 1',
      cv: {
        filePath: '/tmp/cv.pdf',
        fileType: 'application/pdf',
      },
    });
    expect(body.educations).toEqual([
      {
        institution: 'UPM',
        title: 'Ingeniería Informática',
        startDate: '2024-01-10',
        endDate: '2024-06-10',
      },
    ]);
    expect(body.workExperiences).toEqual([
      {
        company: 'Acme',
        position: 'Frontend Engineer',
        description: '',
        startDate: '2022-03-01',
        endDate: '2024-04-01',
      },
    ]);
    expect(await screen.findByText('Candidato añadido con éxito')).toBeInTheDocument();
    expect(screen.queryByText(/Error al añadir candidato:/)).not.toBeInTheDocument();
  });

  it('shows the backend validation error message for invalid submissions', async () => {
    global.fetch.mockResolvedValue({
      status: 400,
      json: async () => ({ message: 'email duplicado' }),
    });

    render(<AddCandidateForm />);
    fillRequiredFields();

    fireEvent.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(await screen.findByText('Error al añadir candidato: Datos inválidos: email duplicado')).toBeInTheDocument();
    expect(screen.queryByText('Candidato añadido con éxito')).not.toBeInTheDocument();
  });

  it('shows a generic server error when the backend returns 500', async () => {
    global.fetch.mockResolvedValue({
      status: 500,
    });

    render(<AddCandidateForm />);
    fillRequiredFields();

    fireEvent.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(await screen.findByText('Error al añadir candidato: Error interno del servidor')).toBeInTheDocument();
  });
});