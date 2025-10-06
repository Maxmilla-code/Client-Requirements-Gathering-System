export interface RequirementForm {
  id: string;
  projectName: string;
  description: string;
  scope: string;
  features: string[];
  budget: string;
  deadline: string;
  createdAt: string;
  status: "Pending" | "In Progress" | "Completed";
}

const STORAGE_KEY = "requify-forms";

export const getForms = (): RequirementForm[] => {
  if (typeof window === "undefined") {
    return [];
  }
  const forms = localStorage.getItem(STORAGE_KEY);
  return forms ? JSON.parse(forms) : [];
};

export const addForm = (form: Omit<RequirementForm, "id" | "createdAt" | "status">): RequirementForm => {
  const forms = getForms();
  const newForm: RequirementForm = {
    ...form,
    id: new Date().getTime().toString(),
    createdAt: new Date().toISOString(),
    status: "Pending",
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...forms, newForm]));
  return newForm;
};

export const getFormById = (id: string): RequirementForm | undefined => {
  const forms = getForms();
  return forms.find((form) => form.id === id);
};

export const updateForm = (updatedForm: RequirementForm): RequirementForm => {
  const forms = getForms();
  const formIndex = forms.findIndex((form) => form.id === updatedForm.id);
  if (formIndex > -1) {
    forms[formIndex] = updatedForm;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(forms));
  }
  return updatedForm;
};

export const deleteForm = (id: string): void => {
  const forms = getForms();
  const updatedForms = forms.filter((form) => form.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedForms));
};