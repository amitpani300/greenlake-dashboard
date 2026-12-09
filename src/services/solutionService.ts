export interface Solution {
  id: string | number;
  name: string;
  category: string;
  offering: string;
  description: string;
}

type JsonRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is JsonRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const readString = (
  record: JsonRecord,
  keys: string[],
  fieldName: string
): string => {
  const value = keys.map((key) => record[key]).find((item) => item !== undefined);

  if (typeof value !== "string") {
    throw new Error(`The solutions response is missing ${fieldName}.`);
  }

  return value;
};

const readSolutions = (payload: unknown): unknown[] => {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) {
    throw new Error("The solutions response has an unexpected format.");
  }

  for (const key of ["solutions", "items", "content", "results", "data"]) {
    if (Array.isArray(payload[key])) {
      return payload[key];
    }
  }

  throw new Error("The solutions response does not contain a solutions list.");
};

const toSolution = (value: unknown, index: number): Solution => {
  if (!isRecord(value)) {
    throw new Error(`Solution ${index + 1} has an unexpected format.`);
  }

  const id = value.id ?? value.solutionId;
  if (typeof id !== "string" && typeof id !== "number") {
    throw new Error(`Solution ${index + 1} is missing its id.`);
  }

  return {
    id,
    name: readString(value, ["name", "solutionName", "title"], "name"),
    category: readString(value, ["category", "solutionCategory"], "category"),
    offering: readString(value, ["offering", "offeringName"], "offering"),
    description: readString(value, ["description"], "description"),
  };
};

const readErrorMessage = async (response: Response): Promise<string> => {
  try {
    const body: unknown = await response.json();
    if (isRecord(body) && typeof body.message === "string") {
      return body.message;
    }
  } catch {
    // Non-JSON error responses use the status-based message below.
  }

  return `Unable to load solutions (HTTP ${response.status}).`;
};

export const getSolutions = async (): Promise<Solution[]> => {
  const response = await fetch("/api/solutions");

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }

  const payload: unknown = await response.json();
  return readSolutions(payload).map(toSolution);
};
