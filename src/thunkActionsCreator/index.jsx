import { userSlice } from "../Slices/userSlice";
import { setStorage } from "../utils/localStorage";

const API_URL = "https://api.pierre-le-developpeur.com/api";

export const setTokenThunk =
  (email, password, rememberChecked) => async (dispatch) => {
    const response = await fetch(`${API_URL}/user/log_in`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json;charset=utf-8",
      },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      const result = await response.json();
      dispatch(userSlice.actions.setToken(result.token));
      if (rememberChecked === true) {
        setStorage(result.token);
      }
      return true;
    }
    return false;
  };

export const setProjectPictureThunk = (formData, token) => async () => {
  const response = await fetch(`${API_URL}/pictures`, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
    },
    body: formData,
  });

  if (!response.ok) return false;

  const result = await response.json();
  result.imageUrl = result.imageUrl.replace(/^http:\/\//, "https://");
  return result;
};

export const deletePictureThunk = (id, token) => async () => {
  const response = await fetch(`${API_URL}/pictures/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!response.ok) return false;
  return response.json();
};

// --- PROJECTS ---
export const getProjectsThunk = () => async (dispatch) => {
  const response = await fetch(`${API_URL}/projects`, { method: "GET" });
  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.setProjects(result));
  return result;
};

export const setProjectThunk = (newProject, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(newProject),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.addProject(result));
  return result;
};

export const putProjectThunk = (newProject, token, id) => async (dispatch) => {
  const response = await fetch(`${API_URL}/projects/${id}`, {
    method: "PUT",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(newProject),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(
    userSlice.actions.updateProject(
      result?._id ? result : { ...newProject, _id: id },
    ),
  );
  return result;
};

export const deleteProjectThunk = (projectId, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/projects/${projectId}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.removeProject(projectId));
  return result;
};

// --- TRANSLATIONS ---
export const getTranslationsThunk = () => async (dispatch) => {
  const response = await fetch(`${API_URL}/translations`, { method: "GET" });
  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.setTranslations(result));
  return result;
};

export const getTranslationThunk = () => async (dispatch) => {
  const response = await fetch(
    `${API_URL}/translations/65d740360e76aef74b084e09`,
    { method: "GET" },
  );
  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.setTranslations(result));
  return result;
};

export const setTranslationThunk =
  (projectTranslation, token) => async (dispatch) => {
    const response = await fetch(`${API_URL}/translations`, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/json",
        "Content-Type": "application/json;charset=utf-8",
      },
      body: JSON.stringify(projectTranslation),
    });

    if (!response.ok) return false;

    const result = await response.json();
    dispatch(userSlice.actions.addTranslation(result));
    return result;
  };

export const putTranslationThunk = (translation, token) => async (dispatch) => {
  const id = "65d740360e76aef74b084e09";
  const response = await fetch(`${API_URL}/translations/${id}`, {
    method: "PUT",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(translation),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(
    userSlice.actions.updateTranslation(
      result?._id ? result : { ...translation, _id: id },
    ),
  );
  return result;
};

export const deleteTranslationThunk =
  (translationId, token) => async (dispatch) => {
    const response = await fetch(`${API_URL}/translations/${translationId}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    if (!response.ok) return false;

    const result = await response.json();
    dispatch(userSlice.actions.removeTranslation(translationId));
    return result;
  };

// --- SKILLS ---
export const getSkillsThunk = () => async (dispatch) => {
  const response = await fetch(`${API_URL}/skills`, { method: "GET" });
  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.setSkills(result));
  return result;
};

export const setSkillThunk = (skill, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/skills`, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(skill),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.addSkill(result));
  return result;
};

export const putSkillThunk = (skill, token, skillId) => async (dispatch) => {
  const response = await fetch(`${API_URL}/skills/${skillId}`, {
    method: "PUT",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(skill),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(
    userSlice.actions.updateSkill(
      result?._id ? result : { ...skill, _id: skillId },
    ),
  );
  return result;
};

export const deleteSkillThunk = (skillId, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/skills/${skillId}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.removeSkill(skillId));
  return result;
};

// --- TOOLS ---
export const getToolsThunk = () => async (dispatch) => {
  const response = await fetch(`${API_URL}/tools`, { method: "GET" });
  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.setTools(result));
  return result;
};

export const setToolThunk = (tool, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/tools`, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(tool),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.addTool(result));
  return result;
};

export const putToolThunk = (tool, token, ToolId) => async (dispatch) => {
  const response = await fetch(`${API_URL}/tools/${ToolId}`, {
    method: "PUT",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(tool),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(
    userSlice.actions.updateTool(
      result?._id ? result : { ...tool, _id: ToolId },
    ),
  );
  return result;
};

export const deleteToolThunk = (toolId, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/tools/${toolId}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.removeTool(toolId));
  return result;
};

// --- SLIDERS ---
export const getSlidersThunk = () => async (dispatch) => {
  const response = await fetch(`${API_URL}/sliders`, { method: "GET" });
  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.setSliders(result));
  return result;
};

export const setSlideThunk = (slide, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/sliders`, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(slide),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.addSlider(result));
  return result;
};

export const deleteSlideThunk = (slideId, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/sliders/${slideId}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.removeSlider(slideId));
  return result;
};

// --- LIKES ---
export const getLikesThunk = () => async (dispatch) => {
  const response = await fetch(`${API_URL}/likes`, { method: "GET" });
  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.setLikes(result));
  return result;
};

export const setLikeThunk = (likes, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/likes`, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(likes),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.addLike(result));
  return result;
};

export const deleteLikesThunk = (likeId, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/likes/${likeId}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(userSlice.actions.removeLike(likeId));
  return result;
};

export const putLikeThunk = (like, token) => async (dispatch) => {
  const response = await fetch(`${API_URL}/likes/${like._id}`, {
    method: "PUT",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/json",
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify(like),
  });

  if (!response.ok) return false;

  const result = await response.json();
  dispatch(
    userSlice.actions.updateLike({
      id: result.updatedLike._id,
      likes: result.updatedLike.likes,
    }),
  );
  return result;
};
