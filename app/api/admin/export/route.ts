import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    // CSV HEADERS
    const headers = [
      "Name",
      "Phone",
      "WhatsApp",
      "Email",
      "Collection",
      "Created At",
    ];

    // CSV ROWS
    const rows = leads.map((lead) => [
      lead.name,
      lead.phone,
      lead.whatsapp,
      lead.email,
      lead.collection,
      lead.createdAt,
    ]);

    // COMBINE CSV
    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.join(",")
      ),
    ].join("\n");

    // RETURN CSV FILE
    return new Response(csvContent, {
      status: 200,
      headers: {
        "Content-Type":
          "text/csv",
        "Content-Disposition":
          'attachment; filename="si-makers-leads.csv"',
      },
    });
  } catch (error) {
    console.log(error);

    return new Response(
      "Export failed",
      {
        status: 500,
      }
    );
  }
}