import {
  LONGITUD_MIN_CONTRASENA,
  esContrasenaValida,
  PATRON_CONTRASENA_EMPLEADO,
  PATRON_CORREO,
  PATRON_ID_EMPLEADO,
  PATRON_NOMBRE,
} from './validadores';

describe('Validadores de EcoCafé', () => {
  describe('correo', () => {
    it('acepta correos válidos', () => {
      for (const c of ['ana@correo.com', 'a.b-c+d@mail.co.mx', 'x_1@uni.edu']) {
        expect(PATRON_CORREO.test(c), c).toBe(true);
      }
    });

    it('rechaza correos sin arroba, dominio o terminación', () => {
      for (const c of ['anacorreo.com', 'ana@', 'ana@correo', 'ana@correo.c', '@correo.com', 'ana@@correo.com', 'ana@correo..com', 'ana @correo.com']) {
        expect(PATRON_CORREO.test(c), c).toBe(false);
      }
    });
  });

  describe('contraseña', () => {
    it('acepta contraseñas con mayúscula, minúscula y número (7+ caracteres)', () => {
      for (const c of ['Abcdef1', 'Cafe2026X', 'abcDEF123']) {
        expect(esContrasenaValida(c), c).toBe(true);
      }
    });

    it('rechaza las que incumplen alguna regla', () => {
      const malas = [
        'Abc12', // muy corta
        'Abc123', // 6 caracteres: no es mayor a 6
        'abcdefg1', // sin mayúscula
        'ABCDEFG1', // sin minúscula
        'Abcdefgh', // sin número
        'Abc def1', // espacio
        'Abcdef1!', // carácter especial
        'Contraseña1', // ñ no está permitida
        '',
      ];
      for (const c of malas) {
        expect(esContrasenaValida(c), c).toBe(false);
      }
    });

    it('exige más de 6 caracteres (mínimo 7)', () => {
      expect(LONGITUD_MIN_CONTRASENA).toBe(7);
    });
  });

  describe('ID de empleado', () => {
    it('acepta exactamente 8 dígitos', () => {
      for (const id of ['12345678', '00000001']) {
        expect(PATRON_ID_EMPLEADO.test(id), id).toBe(true);
      }
    });

    it('rechaza menos o más de 8 dígitos y cualquier no-número', () => {
      for (const id of ['', '1234567', '123456789', '1234abcd', '1234 678', '1234567a']) {
        expect(PATRON_ID_EMPLEADO.test(id), id).toBe(false);
      }
    });
  });

  describe('contraseña de empleado', () => {
    it('acepta exactamente 8 caracteres', () => {
      for (const c of ['Abcd1234', 'abcdefgh', '12345678', 'Ab#4$6&8']) {
        expect(PATRON_CONTRASENA_EMPLEADO.test(c), c).toBe(true);
      }
    });

    it('rechaza menos o más de 8 caracteres y los espacios', () => {
      for (const c of ['', 'Abcd123', 'Abcd12345', 'Abcd 123', ' Abcd123']) {
        expect(PATRON_CONTRASENA_EMPLEADO.test(c), c).toBe(false);
      }
    });
  });

  describe('nombre', () => {
    it('acepta letras con acentos y espacios', () => {
      for (const n of ['José', 'María Fernanda', "O'Brien", 'Núñez']) {
        expect(PATRON_NOMBRE.test(n), n).toBe(true);
      }
    });

    it('rechaza vacío, solo espacios, números y símbolos', () => {
      for (const n of ['', '   ', 'Ana3', 'Ana@']) {
        expect(PATRON_NOMBRE.test(n), n).toBe(false);
      }
    });
  });
});
