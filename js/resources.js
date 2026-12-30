/*
 * resources.js
 * The list on the Get help page. To add an organization, copy one entry,
 * change the words, and put it in the right group.
 *
 * Each entry:
 *   group        'agencies' | 'legal' | 'centers' | 'info'
 *   name         { en, es }
 *   description  { en, es }  one or two short sentences
 *   details      { en: [lines], es: [lines] }  optional: address, phone, hours
 *   phone        optional, shown as a tap-to-call link
 *   url          the website
 *   checked      'YYYY-MM-DD' when a person last confirmed the entry,
 *                or null if it still needs checking (no date is shown)
 *
 * A group with no entries is hidden on the page.
 *
 * Works in the browser (window.RESOURCES) and in Node (require).
 */
(function (root) {
  'use strict';

  var RESOURCES = {
    // The U.S. Department of Labor Wage and Hour Division helpline.
    helpline: '1-866-487-9243',
    helplineLetters: '1-866-4-USWAGE',

    groups: ['agencies', 'legal', 'centers', 'info'],

    items: [
      {
        group: 'agencies',
        name: {
          en: 'Pennsylvania Department of Labor & Industry: wage complaint',
          es: 'Departamento de Trabajo e Industria de Pensilvania: queja de salario'
        },
        description: {
          en: 'File a complaint about unpaid wages under Pennsylvania law. The form is online and available in Spanish.',
          es: 'Presente una queja por salarios no pagados bajo la ley de Pensilvania. El formulario está en internet y disponible en español.'
        },
        details: {
          en: ['Bureau of Labor Law Compliance', '1301 Labor and Industry Building, 651 Boas Street, Harrisburg, PA 17121'],
          es: ['Bureau of Labor Law Compliance (Oficina de Cumplimiento de Leyes Laborales)', '1301 Labor and Industry Building, 651 Boas Street, Harrisburg, PA 17121']
        },
        url: 'https://www.pa.gov/services/dli/file-a-wage-payment-and-collection-complaint',
        checked: '2026-10-21'
      },
      {
        group: 'agencies',
        name: {
          en: 'U.S. Department of Labor, Wage and Hour Division',
          es: 'Departamento de Trabajo de EE. UU., División de Horas y Salarios'
        },
        description: {
          en: 'File a complaint about minimum wage or overtime. Calling is free, and interpreters are available.',
          es: 'Presente una queja sobre el salario mínimo o las horas extra. La llamada es gratis y hay intérpretes disponibles.'
        },
        details: {
          en: ['Monday to Friday, 8:00 a.m. to 4:30 p.m. local time'],
          es: ['Lunes a viernes, de 8:00 a.m. a 4:30 p.m., hora local']
        },
        phone: '1-866-487-9243',
        url: 'https://www.dol.gov/agencies/whd/contact/complaints',
        checked: '2026-10-21'
      },

      // VERIFY BEFORE LAUNCH: PALawHelp.org and the Pennsylvania Legal Aid Network.
      {
        group: 'legal',
        name: { en: 'PALawHelp.org', es: 'PALawHelp.org' },
        description: {
          en: 'Free legal information for Pennsylvanians, plus a directory to help you find a legal aid office near you.',
          es: 'Información legal gratuita para personas en Pensilvania, con un directorio para encontrar una oficina de ayuda legal cerca de usted.'
        },
        url: 'https://www.palawhelp.org/',
        checked: null
      },
      {
        group: 'legal',
        name: { en: 'Pennsylvania Legal Aid Network', es: 'Pennsylvania Legal Aid Network (Red de Ayuda Legal de Pensilvania)' },
        description: {
          en: 'A network of nonprofit legal aid offices that provide free civil legal help to low-income Pennsylvanians.',
          es: 'Una red de oficinas de ayuda legal sin fines de lucro que dan ayuda legal civil gratuita a personas de bajos ingresos en Pensilvania.'
        },
        url: 'https://palegalaid.net/',
        checked: null
      },

      // Pittsburgh area. Details were copied from each group's own website on
      // 2026-10-24. VERIFY BEFORE LAUNCH: call each number, then set `checked`.
      {
        group: 'legal',
        name: { en: 'Justice at Work PA', es: 'Justice at Work PA' },
        description: {
          en: 'Free legal help for low-wage workers across Pennsylvania with unpaid wages and other work problems. Intake staff speak English and Spanish.',
          es: 'Ayuda legal gratuita para trabajadores de bajos salarios en toda Pensilvania, con salarios no pagados y otros problemas en el trabajo. El personal de admisión habla inglés y español.'
        },
        details: {
          en: ['Pittsburgh office: 1010 Western Avenue, Suite 300, Pittsburgh, PA 15233', 'Pittsburgh: 412-701-4368', 'Intake: Monday, Wednesday, Thursday, and Friday, 9:00 a.m. to 5:00 p.m.'],
          es: ['Oficina de Pittsburgh: 1010 Western Avenue, Suite 300, Pittsburgh, PA 15233', 'Pittsburgh: 412-701-4368', 'Admisión: lunes, miércoles, jueves y viernes, de 9:00 a.m. a 5:00 p.m.']
        },
        phone: '1-800-729-1607',
        url: 'https://www.justiceatworklegalaid.org/',
        checked: null
      },
      {
        group: 'legal',
        name: { en: 'Neighborhood Legal Services', es: 'Neighborhood Legal Services (Servicios Legales Vecinales)' },
        description: {
          en: 'Free civil legal aid, including help with wage claims, for people with low incomes in Allegheny, Beaver, Butler, and Lawrence counties.',
          es: 'Ayuda legal civil gratuita, incluida ayuda con reclamos de salario, para personas de bajos ingresos en los condados de Allegheny, Beaver, Butler y Lawrence.'
        },
        details: {
          en: ['928 Penn Avenue, Pittsburgh, PA 15222'],
          es: ['928 Penn Avenue, Pittsburgh, PA 15222']
        },
        phone: '1-866-761-6572',
        url: 'https://nlsa.us/',
        checked: null
      },
      {
        group: 'legal',
        name: { en: 'Allegheny County Bar Association Lawyer Referral Service', es: 'Servicio de Referencia de Abogados del Colegio de Abogados del Condado de Allegheny' },
        description: {
          en: 'Connects you with a private lawyer. The first consultation, up to 30 minutes, is free. After that, the lawyer may charge a fee.',
          es: 'Le pone en contacto con un abogado privado. La primera consulta, de hasta 30 minutos, es gratis. Después, el abogado puede cobrar.'
        },
        phone: '412-261-5555',
        url: 'https://www.getapittsburghlawyer.com/',
        checked: null
      },
      // Added 2026-12-29. Details were copied from each group's own website
      // that day. VERIFY BEFORE LAUNCH: call each number, then set `checked`.
      {
        group: 'legal',
        name: { en: 'Community Legal Services of Philadelphia', es: 'Community Legal Services of Philadelphia (Servicios Legales Comunitarios)' },
        description: {
          en: 'Free legal help with wage claims, unpaid overtime, illegal deductions, and being wrongly treated as a contractor. For Philadelphia residents with low incomes.',
          es: 'Ayuda legal gratuita con reclamos de salario, horas extra no pagadas, descuentos ilegales y ser tratado por error como contratista. Para residentes de Filadelfia de bajos ingresos.'
        },
        details: {
          en: ['Center City: 123 S. Broad Street, Suite 400, Philadelphia, PA 19109', 'North Philadelphia: 1410 W. Erie Avenue, Philadelphia, PA 19140 (215-227-2400)'],
          es: ['Center City: 123 S. Broad Street, Suite 400, Philadelphia, PA 19109', 'Norte de Filadelfia: 1410 W. Erie Avenue, Philadelphia, PA 19140 (215-227-2400)']
        },
        phone: '215-981-3700',
        url: 'https://clsphila.org/services/employment/',
        checked: null
      },
      {
        group: 'legal',
        name: { en: 'Community Justice Project', es: 'Community Justice Project (Proyecto de Justicia Comunitaria)' },
        description: {
          en: 'Free lawyers for people with low incomes across Pennsylvania. They bring group lawsuits for workers who weren’t paid minimum wage, overtime, or time before and after shifts.',
          es: 'Abogados gratuitos para personas de bajos ingresos en toda Pensilvania. Presentan demandas colectivas para trabajadores a quienes no se les pagó el salario mínimo, las horas extra o el tiempo antes y después de sus turnos.'
        },
        details: {
          en: ['Harrisburg: 118 Locust Street, Harrisburg, PA 17101', 'Also has offices in Pittsburgh (412-434-6002), Reading (610-370-7459), Hazleton (570-501-3356), and Scranton (570-354-2741)'],
          es: ['Harrisburg: 118 Locust Street, Harrisburg, PA 17101', 'También tiene oficinas en Pittsburgh (412-434-6002), Reading (610-370-7459), Hazleton (570-501-3356) y Scranton (570-354-2741)']
        },
        phone: '717-710-3834',
        url: 'https://www.communityjusticeproject.org/what-we-do/employment/',
        checked: null
      },
      {
        group: 'centers',
        name: { en: 'Casa San José', es: 'Casa San José' },
        description: {
          en: 'A community resource center for Latino families in Pittsburgh. Staff speak Spanish and can connect you with other services, including legal referrals.',
          es: 'Un centro comunitario de recursos para familias latinas en Pittsburgh. El personal habla español y puede conectarle con otros servicios, incluidas referencias legales.'
        },
        details: {
          en: ['Beechview, Pittsburgh'],
          es: ['Beechview, Pittsburgh']
        },
        phone: '412-343-3111',
        url: 'https://casasanjose.org/',
        checked: null
      },

      {
        group: 'centers',
        name: { en: 'Make the Road Pennsylvania', es: 'Make the Road Pennsylvania' },
        description: {
          en: 'A member-led group that organizes Latino, Black, immigrant, and working-class families in Allentown, Reading, and Philadelphia. Much of their information is in Spanish.',
          es: 'Un grupo dirigido por sus miembros que organiza a familias latinas, negras, inmigrantes y trabajadoras en Allentown, Reading y Filadelfia. Gran parte de su información está en español.'
        },
        details: {
          en: ['Allentown: 144 N. 7th Street, Allentown, PA 18101', 'Email: hola@maketheroadpa.org'],
          es: ['Allentown: 144 N. 7th Street, Allentown, PA 18101', 'Correo: hola@maketheroadpa.org']
        },
        url: 'https://www.maketheroadpa.org/',
        checked: null
      },

      // To add more groups, copy this template, remove the //, and fill it
      // in. Use group: 'legal' for legal aid, 'centers' for worker centers.
      // {
      //   group: 'centers',
      //   name: { en: '', es: '' },
      //   description: { en: '', es: '' },
      //   details: { en: ['Street address, Pittsburgh, PA'], es: ['Street address, Pittsburgh, PA'] },
      //   phone: '',
      //   url: '',
      //   checked: 'YYYY-MM-DD'
      // },

      {
        group: 'info',
        name: { en: 'Worker.gov', es: 'Worker.gov' },
        description: {
          en: 'A federal guide to your rights at work, written in plain language.',
          es: 'Una guía federal sobre sus derechos en el trabajo, escrita en palabras sencillas.'
        },
        url: 'https://www.worker.gov/',
        checked: '2026-10-21'
      }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = RESOURCES;
  } else {
    root.RESOURCES = RESOURCES;
  }
})(typeof window !== 'undefined' ? window : globalThis);
