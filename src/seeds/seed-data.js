import "dotenv/config";

const BASE_URL = "http://localhost:3001/api";
let token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJnUzBFTzV3N3ZoZzBreGU3dGtyNCIsInVzdWFyaW8iOiJwcm95ZWN0byIsInJvbGUiOiJBRE1JTiIsInJvbGVJZCI6InJvbGVfYWRtaW4iLCJwZXJtaXNzaW9ucyI6WyJhdWRpdDpyZWFkIiwiYXV0aDptZSIsImNsaWVudHM6Y3JlYXRlIiwiY2xpZW50czpkZWxldGUiLCJjbGllbnRzOnJlYWQiLCJjbGllbnRzOnVwZGF0ZSIsImRhc2hib2FyZDpyZWFkIiwiaW52ZW50b3J5OnJlYWQiLCJpbnZlbnRvcnk6dXBkYXRlIiwicGVybWlzc2lvbnM6Y3JlYXRlIiwicGVybWlzc2lvbnM6ZGVsZXRlIiwicGVybWlzc2lvbnM6cmVhZCIsInBlcm1pc3Npb25zOnNlZWQiLCJwZXJtaXNzaW9uczp1cGRhdGUiLCJwcm9kdWN0czpjcmVhdGUiLCJwcm9kdWN0czpkZWxldGUiLCJwcm9kdWN0czpyZWFkIiwicHJvZHVjdHM6dXBkYXRlIiwicmVjZXBjaW9uZXM6Y3JlYXRlIiwicmVjZXBjaW9uZXM6ZGVsZXRlIiwicmVjZXBjaW9uZXM6cmVhZCIsInJlY2VwY2lvbmVzOnVwZGF0ZSIsInJvbGVzOmNyZWF0ZSIsInJvbGVzOmRlbGV0ZSIsInJvbGVzOnJlYWQiLCJyb2xlczp1cGRhdGUiLCJzdXBwbGllcnM6Y3JlYXRlIiwic3VwcGxpZXJzOmRlbGV0ZSIsInN1cHBsaWVyczpyZWFkIiwic3VwcGxpZXJzOnVwZGF0ZSIsInVzZXJzOmNyZWF0ZSIsInVzZXJzOmRlbGV0ZSIsInVzZXJzOnJlYWQiLCJ1c2Vyczp1cGRhdGUiXSwiaWF0IjoxNzgwMjYyNjY2LCJleHAiOjE3ODAyOTE0NjZ9.BGPSBxLuLPAhpFt6NQ8eYWjcpwAoaHx_OAEfha4diQg";

const api = async (method, url, body) => {
  const res = await fetch(`${BASE_URL}${url}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));
  return data;
};

const login = async () => {
  const data = await api("POST", "/auth/login", {
    usuario: "proyecto",
    password: "Hello2U",
  });
  token = data.token;
  console.log("✅ Login exitoso");
};

/* const seedClientes = async () => {
  const clientes = [
    {
      nombre: "CyberNet Systems S.A.",
      contacto: "Alejandro Ruiz",
      email: "aruiz@cybernet.com",
      tipo: "B2B",
      activo: true,
    },
    {
      nombre: "Mauricio Pineda",
      contacto: "Mauricio Pineda",
      email: "mau.pineda@icloud.com",
      tipo: "B2C",
      activo: true,
    },
    {
      nombre: "DataCloud Soluciones",
      contacto: "Gabriela Luna",
      email: "gluna@datacloud.mx",
      tipo: "B2B",
      activo: true,
    },
    {
      nombre: "Nexo Tecnológico",
      contacto: "Fernando Arce",
      email: "farce@nexotec.com",
      tipo: "B2B",
      activo: false, // Variación de estado para pruebas
    },
    {
      nombre: "Camila Estrada",
      contacto: "Camila Estrada",
      email: "camila.estrada@gmail.com",
      tipo: "B2C",
      activo: true,
    },
  ];

  for (const c of clientes) {
    await api("POST", "/clients", c);
    console.log(`✅ Cliente creado: ${c.nombre}`);
  }
};

const seedProveedores = async () => {
  const proveedores = [
    {
      nombre: "AMD Latam",
      rfc: "AMD930412MX1",
      email: "distribucion@amd.mx",
      telefono: "55-4122-8080",
      activo: true,
    },
    {
      nombre: "ASUS México",
      rfc: "AME020815TR2",
      email: "soporte.ventas@asus.mx",
      telefono: "55-3099-4512",
      activo: true,
    },
    {
      nombre: "Kingston Technology",
      rfc: "KTE871120KT3",
      email: "mayoreo@kingston.mx",
      telefono: "55-1122-3344",
      activo: true,
    },
    {
      nombre: "Cisco Systems Mx",
      rfc: "CSM960518CS4",
      email: "partners@cisco.mx",
      telefono: "55-8800-9900",
      activo: true,
    },
    {
      nombre: "Western Digital",
      rfc: "WDI740325WD5",
      email: "ventas@wdc.mx",
      telefono: "55-6677-8899",
      activo: true,
    },
  ];

  const ids = [];
  for (const p of proveedores) {
    const data = await api("POST", "/suppliers", p);
    ids.push(data.item);
    console.log(`✅ Proveedor creado: ${p.nombre}`);
  }
  return ids;
};

const seedProductos = async () => {
  const productos = [
    {
      sku: "TECH-0020",
      nombre: "Memoria RAM Kingston Fury 16GB",
      categoria: "Componentes",
      marca: "Kingston Technology",
      precioCompra: 850,
      precioVenta: 1200,
      stock: 40,
      stockMinimo: 10,
      activo: true,
    },
    {
      sku: "TECH-0021",
      nombre: "Procesador AMD Ryzen 7",
      categoria: "Componentes",
      marca: "AMD Latam",
      precioCompra: 3800,
      precioVenta: 4999,
      stock: 12,
      stockMinimo: 4,
      activo: true,
    },
    {
      sku: "TECH-0022",
      nombre: "Tarjeta Madre ASUS ROG Strix",
      categoria: "Componentes",
      marca: "ASUS México",
      precioCompra: 2900,
      precioVenta: 3999,
      stock: 8,
      stockMinimo: 3,
      activo: true,
    },
    {
      sku: "TECH-0023",
      nombre: "Router Cisco ISR 4331",
      categoria: "Redes",
      marca: "Cisco Systems Mx",
      precioCompra: 12500,
      precioVenta: 16499,
      stock: 3,
      stockMinimo: 1,
      activo: true,
    },
    {
      sku: "TECH-0024",
      nombre: "Disco Duro Externo WD 2TB",
      categoria: "Almacenamiento",
      marca: "Western Digital",
      precioCompra: 1100,
      precioVenta: 1599,
      stock: 25,
      stockMinimo: 8,
      activo: true,
    },
  ];

  const ids = [];
  for (const p of productos) {
    const data = await api("POST", "/products", p);
    ids.push(data.item);
    console.log(`✅ Producto creado: ${p.nombre}`);
  }
  return ids;
}; */

const seedRecepciones = async (proveedores, productos) => {
  const recepciones = [
    // --- NUEVAS EN PROCESO (Se quedan en estado "Borrador" automáticamente al hacer POST) ---
    {
      supplierId: proveedores[0].id, // AMD Latam
      folio: "NEW-TECH-100",
      fecha: "2026-05-29",
      comentarios: "Revisión de lotes en aduana norte",
      items: [
        { productId: productos[1].id, cantidad: 12, costoUnitario: 3800 },
      ],
    },
    {
      supplierId: proveedores[1].id, // ASUS México
      folio: "NEW-TECH-101",
      fecha: "2026-05-30",
      comentarios: "Espera de aprobación por presupuesto mensual",
      items: [{ productId: productos[2].id, cantidad: 6, costoUnitario: 2900 }],
    },
    {
      supplierId: proveedores[2].id, // Kingston Technology
      folio: "NEW-TECH-102",
      fecha: "2026-05-31",
      comentarios: "Validando disponibilidad de empaque alterno",
      items: [{ productId: productos[0].id, cantidad: 45, costoUnitario: 850 }],
    },

    // --- NUEVAS QUE VAMOS A CANCELAR ---
    {
      supplierId: proveedores[4].id, // Western Digital
      folio: "NEW-TECH-200",
      fecha: "2026-05-15",
      comentarios: "Cancelada por inconsistencia en precios pactados",
      items: [
        { productId: productos[4].id, cantidad: 80, costoUnitario: 1100 },
      ],
    },
    {
      supplierId: proveedores[3].id, // Cisco Systems Mx
      folio: "NEW-TECH-201",
      fecha: "2026-05-18",
      comentarios: "Cancelada por duplicidad de orden de compra",
      items: [
        { productId: productos[3].id, cantidad: 2, costoUnitario: 12500 },
      ],
    },
  ];

  for (const r of recepciones) {
    const data = await api("POST", "/recepciones", r);
    console.log(`✅ Recepción registrada: ${r.folio}`);

    // Extraemos el ID real generado por el servidor
    const recepcionId = data?.item?.id || data?.id;

    // Si el folio empieza con NEW-TECH-2, le aplicamos la cancelación inmediata
    if (r.folio.startsWith("NEW-TECH-2")) {
      await api("PATCH", `/recepciones/${recepcionId}/cancel`);
      console.log(`❌ Recepción enviada a estado CANCELADA: ${r.folio}`);
    } else {
      // Las de prefijo NEW-TECH-1 no entran aquí, por lo que se quedan guardadas como "Borrador"
      console.log(`⏳ Recepción se mantiene en estado BORRADOR: ${r.folio}`);
    }
  }
};

const run = async () => {
  try {
    await login();

    console.log(
      "🔍 Obteniendo proveedores y productos existentes de la base de datos...",
    );

    const resProveedores = await api("GET", "/suppliers");
    const resProductos = await api("GET", "/products");

    // 👇 ESTO NOS VA A DECIR CÓMO VIENE TU RESPUESTA REAL 👇

    // Ajusta aquí abajo según lo que veas en la consola:
    const proveedores = resProveedores.items;
    const productos = resProductos.items;

    console.log(
      `📦 Se encontraron ${proveedores?.length} proveedores y ${productos?.length} productos.`,
    );

    await seedRecepciones(proveedores, productos);

    console.log("\n🎉 Seed de Recepciones completado exitosamente");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};
run();
