import { supabase } from "../lib/supabase";

function toRow(stub) {
  return {
    ...stub,
    watched_on: stub.watched_on || null,
    release_date: stub.release_date || null,
  };
}

function fromRow(row) {
  return {
    ...row,
    watched_on: row.watched_on ?? "",
    release_date: row.release_date ?? "",
  };
}

export async function fetchStubs() {
  const { data, error } = await supabase
    .from("stubs")
    .select("*")
    .order("created_at");

  if (error) throw error;
  return data.map(fromRow);
}

export async function createStub(stub) {
  const { data, error } = await supabase
    .from("stubs")
    .insert(toRow(stub))
    .select()
    .single();

  if (error) throw error;
  return fromRow(data);
}

export async function updateStub(id, changes) {
  const { data, error } = await supabase
    .from("stubs")
    .update(toRow(changes))
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return fromRow(data);
}

export async function deleteStub(id) {
  const { error } = await supabase.from("stubs").delete().eq("id", id);

  if (error) throw error;
}
