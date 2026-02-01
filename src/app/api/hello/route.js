// GET → read data
export function GET() {
  return Response.json({
    success: true,
    message: "GET request (read data)",
  });
}
// Post → create data
export function POST() {
  return Response.json({
    success: true,
    message: "POST request (create data)",
  });
}
//Update → update data
export function PUT() {
  return Response.json({    
    success: true,
    message: "PUT request (update data)",
  });
}
//Delete → delete data
export function DELETE() {
  return Response.json({    
    success: true,
    message: "DELETE request (delete data)",
  });
}