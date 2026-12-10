import { asc, eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { lessons } from "../../../db/schema";
import { isEditorRequest } from "../../../lib/editor-auth";
import {
  parseLessonPayload,
  parseStudentName,
  serializeLesson,
} from "../../../lib/lesson";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function errorResponse(error: unknown) {
  const message = error instanceof Error ? error.message : "기록을 처리하지 못했습니다.";
  const status = message.includes("UNIQUE") || message.includes("unique")
    ? 409
    : message.includes("학생") || message.includes("수업") || message.includes("과제") || message.includes("종료")
      ? 400
      : 500;
  const publicMessage =
    status === 409
      ? "같은 학생의 같은 날짜 수업 기록이 이미 있습니다."
      : status === 500
        ? "잠시 후 다시 시도해주세요."
        : message;

  return Response.json({ error: publicMessage }, { status });
}

export async function GET(request: Request) {
  try {
    const studentValue = new URL(request.url).searchParams.get("student");
    const db = await getDb();
    if (studentValue) {
      const studentName = parseStudentName(studentValue);
      const rows = await db
        .select()
        .from(lessons)
        .where(eq(lessons.studentName, studentName))
        .orderBy(asc(lessons.lessonDate));

      if (rows.length === 0) {
        return Response.json(
          { error: "등록된 이름이 아닙니다. 다시 확인해주세요." },
          { status: 404 },
        );
      }

      return Response.json({ lessons: rows.map(serializeLesson) });
    }

    if (!(await isEditorRequest(request))) {
      return Response.json(
        { error: "학생 이름을 입력해주세요." },
        { status: 400 },
      );
    }

    const rows = await db
      .select()
      .from(lessons)
      .orderBy(asc(lessons.studentName), asc(lessons.lessonDate));
    return Response.json({ lessons: rows.map(serializeLesson) });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  if (!(await isEditorRequest(request))) {
    return Response.json(
      { error: "선생님 비밀번호를 다시 입력해주세요." },
      { status: 401 },
    );
  }

  try {
    const values = parseLessonPayload(await request.json());
    const db = await getDb();
    const [created] = await db.insert(lessons).values(values).returning();
    return Response.json({ lesson: serializeLesson(created) }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
