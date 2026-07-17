import { supabase } from "./supabase";

const STUDENTS_TABLE = "students";
const LECTURERS_TABLE = "lecturers";
const REPORTS_TABLE = "missing_reports";

export async function registerStudent({ name, registrationNumber, password }) {
  const { data, error } = await supabase
    .from(STUDENTS_TABLE)
    .insert([
      {
        name,
        registration_number: registrationNumber,
        password,
        role: "student"
      }
    ])
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message || "Unable to create account.");
  }

  return data;
}

export async function signInUser(registrationNumber, password) {
  const { data: student, error: studentError } = await supabase
    .from(STUDENTS_TABLE)
    .select("*")
    .eq("registration_number", registrationNumber)
    .eq("password", password)
    .maybeSingle();

  if (student) {
    return { ...student, role: "student" };
  }

  if (studentError) {
    throw new Error(studentError.message || "Unable to authenticate.");
  }

  const { data: lecturer, error: lecturerError } = await supabase
    .from(LECTURERS_TABLE)
    .select("*")
    .eq("registration_number", registrationNumber)
    .eq("password", password)
    .maybeSingle();

  if (lecturer) {
    return { ...lecturer, role: "lecturer" };
  }

  if (lecturerError) {
    throw new Error(lecturerError.message || "Unable to authenticate.");
  }

  throw new Error("Invalid registration number or password.");
}

export async function fetchReportsForUser(user) {
  if (!user) {
    return [];
  }

  let query = supabase.from(REPORTS_TABLE).select("*").order("created_at", { ascending: false });

  if (user.role === "student") {
    query = query.eq("registration_number", user.registration_number);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message || "Unable to load reports.");
  }

  return data || [];
}

export async function submitReport(report) {
  const { data, error } = await supabase
    .from(REPORTS_TABLE)
    .insert([
      {
        student_name: report.student_name,
        registration_number: report.registration_number,
        phone_number: report.phone_number,
        academic_reason: report.academic_reason,
        unit: report.unit,
        lecturer: report.lecturer,
        exam_date: report.exam_date,
        description: report.description,
        status: "Pending Review"
      }
    ])
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message || "Unable to submit report.");
  }

  return data;
}

export async function resolveReport(reportId, status = "Resolved") {
  const { data, error } = await supabase
    .from(REPORTS_TABLE)
    .update({ status })
    .eq("id", reportId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message || "Unable to update report status.");
  }

  return data;
}
