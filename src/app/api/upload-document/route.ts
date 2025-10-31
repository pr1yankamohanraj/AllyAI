import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as any;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type. Please upload a PDF or DOCX file.' }, { status: 400 });
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be less than 10MB.' }, { status: 400 });
    }

    // For now, return a placeholder response
    // In a production environment, you would implement actual text extraction
    const extractedText = `[${file.type === 'application/pdf' ? 'PDF' : 'DOCX'} Document: ${file.name}]\n\nFile uploaded successfully! The text extraction feature is currently being developed. For now, please copy and paste the text content from your document into the text area above, then click "Simplify Document" to get a trauma-informed explanation.`;

    return NextResponse.json({
      message: 'File uploaded successfully',
      fileName: file.name,
      fileSize: file.size,
      extractedText: extractedText
    });

  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json({ 
      error: 'Failed to upload file. Please try again.' 
    }, { status: 500 });
  }
} 