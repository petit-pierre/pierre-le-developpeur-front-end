import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deletePictureThunk,
  putProjectThunk,
  setLikeThunk,
  setProjectThunk,
} from "../../thunkActionsCreator";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import "./postProject.css";

const CATEGORIES = ["Front-end", "Design", "Full stack", "C.M.S"];
const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function formatYoutubeEmbed(rawUrl, isPlaylistAllowed = false) {
  const url = rawUrl.trim();
  if (!url) return "";
  if (url.includes("/embed/")) return url;

  if (isPlaylistAllowed && url.includes("list=")) {
    const listId = new URLSearchParams(url.split("?")[1] || "").get("list");
    if (listId) {
      return `https://www.youtube.com/embed/videoseries?wmode=transparent&rel=0&list=${listId}`;
    }
  }

  const videoMatch = url.match(/(?:v=|youtu\.be\/)([^&?/]+)/);
  if (videoMatch?.[1]) {
    return `https://www.youtube.com/embed/${videoMatch[1]}`;
  }

  return url;
}

function SlideItemCard({
  item,
  index,
  total,
  onMoveLeft,
  onMoveRight,
  onUpdateField,
  onRemove,
  disabled,
}) {
  return (
    <fieldset className="sliderContainer">
      {item.alt === "Video" ? (
        <div>
          <iframe
            className="video"
            width="560"
            height="315"
            src={item.picture}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
          <h3>{item.alt}</h3>
        </div>
      ) : (
        <div>
          <img
            src={item.picture}
            alt={item.alt}
            className="sliderPictureShow"
          />
          <br />
          <textarea
            value={item.alt || ""}
            onChange={(e) => onUpdateField(index, "alt", e.target.value)}
            disabled={disabled}
          />
        </div>
      )}

      <textarea
        value={item.french_content || ""}
        onChange={(e) => onUpdateField(index, "french_content", e.target.value)}
        disabled={disabled}
      />
      <textarea
        value={item.english_content || ""}
        onChange={(e) =>
          onUpdateField(index, "english_content", e.target.value)
        }
        disabled={disabled}
      />

      {index > 0 && (
        <button
          type="button"
          onClick={() => onMoveLeft(index)}
          disabled={disabled}
        >
          move left
        </button>
      )}
      {index < total - 1 && (
        <button
          type="button"
          onClick={() => onMoveRight(index)}
          disabled={disabled}
        >
          move right
        </button>
      )}
      <button type="button" onClick={() => onRemove(index)} disabled={disabled}>
        remove this slide
      </button>
    </fieldset>
  );
}

function PostProject() {
  const { projectId } = useParams();
  const isNew = projectId === "newOne";

  const projects = useSelector((state) => state.data.projects);
  const skillsList = useSelector((state) => state.data.skills);
  const toolsList = useSelector((state) => state.data.tools);
  const token = useSelector((state) => state.data.token);

  const currentProject = isNew
    ? null
    : projects.find((proj) => proj._id === projectId);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Champs principaux (refs pour les textes longs)
  const frenchProjectTitle = useRef();
  const englishProjectTitle = useRef();
  const dateRef = useRef();
  const frenchDescription = useRef();
  const englishDescription = useRef();
  const frenchResum = useRef();
  const englishResum = useRef();
  const linkUrl0 = useRef();
  const linkUrl1 = useRef();
  const linkUrl2 = useRef();
  const linkUrl3 = useRef();

  // États contrôlés pour les sélections et listes
  const [best, setBest] = useState(Boolean(currentProject?.best));
  const [studie, setStudie] = useState(Boolean(currentProject?.studie));
  const [portfolio, setPortfolio] = useState(
    Boolean(currentProject?.portfolio),
  );
  const [agence, setAgence] = useState(Boolean(currentProject?.agence));
  const [category, setCategory] = useState(currentProject?.category || "");
  const [selectedSkills, setSelectedSkills] = useState(
    currentProject?.skills || [],
  );
  const [selectedTools, setSelectedTools] = useState(
    currentProject?.tools || [],
  );

  const [sliders, setSliders] = useState(currentProject?.sliders || []);
  const [details, setDetails] = useState(currentProject?.details || []);

  // Files d'attente des images à supprimer côté API
  const [uploadedSessionPicIds, setUploadedSessionPicIds] = useState([]);
  const [removedSavedPicIds, setRemovedSavedPicIds] = useState([]);

  // Formulaire d'ajout d'une slide (Slider)
  const [sliderType, setSliderType] = useState("Slider");
  const [sliderFile, setSliderFile] = useState(null);
  const [sliderPreview, setSliderPreview] = useState(null);
  const sliderVideoRef = useRef();
  const sliderAltRef = useRef();
  const frenchSliderContentRef = useRef();
  const englishSliderContentRef = useRef();

  // Formulaire d'ajout d'un détail (Details)
  const [detailsType, setDetailsType] = useState("TextPicture");
  const [detailsFile, setDetailsFile] = useState(null);
  const [detailsPreview, setDetailsPreview] = useState(null);
  const detailsVideoRef = useRef();
  const detailsAltRef = useRef();
  const frenchDetailsContentRef = useRef();
  const englishDetailsContentRef = useRef();

  const [isUploadingMedia, setIsUploadingMedia] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Synchronise les états si le store Redux charge après le montage
  useEffect(() => {
    if (currentProject) {
      setBest(Boolean(currentProject.best));
      setStudie(Boolean(currentProject.studie));
      setPortfolio(Boolean(currentProject.portfolio));
      setAgence(Boolean(currentProject.agence));
      setCategory(currentProject.category || "");
      setSelectedSkills(currentProject.skills || []);
      setSelectedTools(currentProject.tools || []);
      setSliders(currentProject.sliders || []);
      setDetails(currentProject.details || []);
    }
  }, [currentProject]);

  // Aperçus locaux des images en cours de sélection
  useEffect(() => {
    if (!sliderFile) {
      setSliderPreview(null);
      return;
    }
    const url = URL.createObjectURL(sliderFile);
    setSliderPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [sliderFile]);

  useEffect(() => {
    if (!detailsFile) {
      setDetailsPreview(null);
      return;
    }
    const url = URL.createObjectURL(detailsFile);
    setDetailsPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [detailsFile]);

  if (token === null) {
    return <Navigate to="../404/" replace={true} />;
  }

  async function uploadPicture(file) {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
      "https://api.pierre-le-developpeur.com/api/pictures",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      },
    );

    if (!response.ok) {
      throw new Error(`Erreur upload image : ${response.status}`);
    }

    const data = await response.json();
    setUploadedSessionPicIds((prev) => [...prev, data._id]);
    return data;
  }

  // --- Gestion des listes Sliders & Details ---
  function moveItem(list, setList, fromIndex, toIndex) {
    if (toIndex < 0 || toIndex >= list.length) return;
    const copy = [...list];
    const [moved] = copy.splice(fromIndex, 1);
    copy.splice(toIndex, 0, moved);
    setList(copy);
  }

  function updateItemField(list, setList, index, field, value) {
    setList(
      list.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  }

  async function removeItem(list, setList, index) {
    const target = list[index];
    setList(list.filter((_, i) => i !== index));

    if (!target?.picture_id || !OBJECT_ID_REGEX.test(target.picture_id)) {
      return;
    }

    if (target.newPicture) {
      // Image uploadée pendant cette session : on la supprime tout de suite
      await dispatch(deletePictureThunk(target.picture_id, token));
      setUploadedSessionPicIds((prev) =>
        prev.filter((id) => id !== target.picture_id),
      );
    } else {
      // Image déjà enregistrée en base : on attend le Save pour la supprimer
      setRemovedSavedPicIds((prev) => [...prev, target.picture_id]);
    }
  }

  async function handleAddSlider(evt) {
    evt.preventDefault();
    const frContent = frenchSliderContentRef.current.value.trim() || "nothing";
    const enContent = englishSliderContentRef.current.value.trim() || "nothing";

    if (sliderType === "Video") {
      const rawVideo = sliderVideoRef.current.value.trim();
      if (!rawVideo) {
        alert("Champs incomplets (URL vidéo requise).");
        return;
      }
      const videoUrl = formatYoutubeEmbed(rawVideo, false);
      setSliders((prev) => [
        ...prev,
        {
          picture: videoUrl,
          picture_id: videoUrl,
          temporaryUrl: videoUrl,
          newPicture: false,
          alt: "Video",
          french_content: frContent,
          english_content: enContent,
        },
      ]);
      sliderVideoRef.current.value = "";
      frenchSliderContentRef.current.value = "";
      englishSliderContentRef.current.value = "";
      return;
    }

    const alt = sliderAltRef.current.value.trim();
    if (!sliderFile || !alt) {
      alert("Champs incomplets (image et texte alternatif requis).");
      return;
    }

    setIsUploadingMedia(true);
    try {
      const uploaded = await uploadPicture(sliderFile);
      setSliders((prev) => [
        ...prev,
        {
          picture: uploaded.imageUrl,
          picture_id: uploaded._id,
          newPicture: true,
          alt,
          french_content: frContent,
          english_content: enContent,
        },
      ]);
      setSliderFile(null);
      sliderAltRef.current.value = "";
      frenchSliderContentRef.current.value = "";
      englishSliderContentRef.current.value = "";
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'envoi de l'image du slider.");
    } finally {
      setIsUploadingMedia(false);
    }
  }

  async function handleAddDetail(evt) {
    evt.preventDefault();
    const frContent = frenchDetailsContentRef.current.value.trim() || "nothing";
    const enContent =
      englishDetailsContentRef.current.value.trim() || "nothing";

    if (detailsType === "Video") {
      const rawVideo = detailsVideoRef.current.value.trim();
      if (!rawVideo) {
        alert("Champs incomplets (URL vidéo requise).");
        return;
      }
      const videoUrl = formatYoutubeEmbed(rawVideo, true);
      setDetails((prev) => [
        ...prev,
        {
          picture: videoUrl,
          picture_id: videoUrl,
          temporaryUrl: videoUrl,
          newPicture: false,
          alt: "Video",
          french_content: frContent,
          english_content: enContent,
        },
      ]);
      detailsVideoRef.current.value = "";
      frenchDetailsContentRef.current.value = "";
      englishDetailsContentRef.current.value = "";
      return;
    }

    const alt = detailsAltRef.current.value.trim();
    if (!detailsFile || !alt) {
      alert("Champs incomplets (image et texte alternatif requis).");
      return;
    }

    setIsUploadingMedia(true);
    try {
      const uploaded = await uploadPicture(detailsFile);
      setDetails((prev) => [
        ...prev,
        {
          picture: uploaded.imageUrl,
          picture_id: uploaded._id,
          newPicture: true,
          alt,
          french_content: frContent,
          english_content: enContent,
        },
      ]);
      setDetailsFile(null);
      detailsAltRef.current.value = "";
      frenchDetailsContentRef.current.value = "";
      englishDetailsContentRef.current.value = "";
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'envoi de l'image de détail.");
    } finally {
      setIsUploadingMedia(false);
    }
  }

  // --- Gestion des checkboxes Skills & Tools ---
  function toggleSelection(list, setList, item) {
    const exists = list.some(
      (entry) => entry.id === item.id || entry.name === item.name,
    );
    if (exists) {
      setList(
        list.filter(
          (entry) => entry.id !== item.id && entry.name !== item.name,
        ),
      );
    } else {
      setList([...list, item]);
    }
  }

  // --- Sauvegarde et annulation ---
  async function saveProject(evt) {
    evt.preventDefault();

    if (
      !frenchProjectTitle.current.value.trim() ||
      !englishProjectTitle.current.value.trim() ||
      !category ||
      !dateRef.current.value ||
      !englishDescription.current.value.trim() ||
      !frenchDescription.current.value.trim() ||
      !frenchResum.current.value.trim() ||
      !englishResum.current.value.trim()
    ) {
      alert("Champs incomplets.");
      return;
    }

    setIsSubmitting(true);

    try {
      const cleanSlides = (items) =>
        items.map(({ newPicture, ...rest }) => rest);

      const projectPayload = {
        portfolio,
        agence,
        best,
        studie,
        french_title: frenchProjectTitle.current.value,
        english_title: englishProjectTitle.current.value,
        category,
        date: dateRef.current.value,
        tools: selectedTools,
        skills: selectedSkills,
        english_description: englishDescription.current.value,
        french_description: frenchDescription.current.value,
        french_resum: frenchResum.current.value,
        english_resum: englishResum.current.value,
        links: [
          { url: linkUrl0.current.value, category: "web" },
          { url: linkUrl1.current.value, category: "web" },
          { url: linkUrl2.current.value, category: "web" },
          { url: linkUrl3.current.value, category: "web" },
        ],
        sliders: cleanSlides(sliders),
        details: cleanSlides(details),
      };

      if (isNew) {
        const [mainLike, sliderLike, contentLike] = await Promise.all([
          dispatch(
            setLikeThunk(
              { title: projectPayload.french_title, likes: 0 },
              token,
            ),
          ),
          dispatch(
            setLikeThunk(
              { title: "slider" + projectPayload.french_title, likes: 0 },
              token,
            ),
          ),
          dispatch(
            setLikeThunk(
              { title: "content" + projectPayload.french_title, likes: 0 },
              token,
            ),
          ),
        ]);

        if (!mainLike || !sliderLike || !contentLike) {
          throw new Error("Erreur lors de la création des compteurs de likes.");
        }

        projectPayload.likes_id = mainLike._id;
        projectPayload.slider_likes_id = sliderLike._id;
        projectPayload.content_likes_id = contentLike._id;

        const created = await dispatch(setProjectThunk(projectPayload, token));
        if (!created) throw new Error("Erreur lors de la création du projet.");
      } else {
        projectPayload.likes_id = currentProject?.likes_id;
        projectPayload.slider_likes_id = currentProject?.slider_likes_id;
        projectPayload.content_likes_id = currentProject?.content_likes_id;

        const updated = await dispatch(
          putProjectThunk(projectPayload, token, projectId),
        );
        if (!updated) {
          throw new Error("Erreur lors de la modification du projet.");
        }
      }

      // Supprime définitivement les anciennes images retirées pendant l'édition
      if (removedSavedPicIds.length > 0) {
        await Promise.all(
          removedSavedPicIds.map((id) =>
            dispatch(deletePictureThunk(id, token)),
          ),
        );
      }

      navigate("/User");
    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
      alert("Une erreur est survenue lors de l'enregistrement.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function cancelProject(evt) {
    evt.preventDefault();
    setIsSubmitting(true);

    // Nettoie les images uploadées pendant la session si l'utilisateur annule
    if (uploadedSessionPicIds.length > 0) {
      await Promise.all(
        uploadedSessionPicIds.map((id) =>
          dispatch(deletePictureThunk(id, token)),
        ),
      );
    }

    navigate("/User");
  }

  const designTools = toolsList.filter((t) => t.categorie === "Design");
  const frontTools = toolsList.filter((t) => t.categorie === "Front-end");
  const backTools = toolsList.filter((t) => t.categorie === "Back-end");

  return (
    <div className="postProject">
      <fieldset>
        <input
          id="topProject"
          type="checkbox"
          className="topProject"
          checked={best}
          onChange={(e) => setBest(e.target.checked)}
        />
        <label htmlFor="topProject">⭐Top project ?</label>

        <input
          id="studie"
          type="checkbox"
          className="studie"
          checked={studie}
          onChange={(e) => setStudie(e.target.checked)}
        />
        <label htmlFor="studie">studie project ?</label>
        <input
          id="DisplayPortfolio"
          type="checkbox"
          className="DisplayPortflio"
          checked={portfolio}
          onChange={(e) => setPortfolio(e.target.checked)}
        />
        <label htmlFor="DisplayPortfolio">Diplay portfolio ?</label>

        <input
          id="displayAgence"
          type="checkbox"
          className="displayAgence"
          checked={agence}
          onChange={(e) => setAgence(e.target.checked)}
        />
        <label htmlFor="displayAgence">Display Agence ?</label>

        <form onSubmit={saveProject}>
          <h1>{isNew ? "Post new project" : "Edit project"}</h1>

          <div>
            <p>title in french : </p>
            <textarea
              ref={frenchProjectTitle}
              defaultValue={currentProject?.french_title || ""}
            />
          </div>

          <div>
            <p>title in english : </p>
            <textarea
              ref={englishProjectTitle}
              defaultValue={currentProject?.english_title || ""}
            />
          </div>

          <div>
            <p>date : </p>
            <input
              ref={dateRef}
              type="date"
              defaultValue={currentProject?.date || ""}
            />
          </div>

          <div>
            <p>description in french : </p>
            <textarea
              ref={frenchDescription}
              defaultValue={currentProject?.french_description || ""}
            />
          </div>

          <div>
            <p>description in english : </p>
            <textarea
              ref={englishDescription}
              defaultValue={currentProject?.english_description || ""}
            />
          </div>

          <div>
            <p>resum in french : </p>
            <textarea
              ref={frenchResum}
              defaultValue={currentProject?.french_resum || ""}
            />
          </div>

          <div>
            <p>resum in english : </p>
            <textarea
              ref={englishResum}
              defaultValue={currentProject?.english_resum || ""}
            />
          </div>

          <fieldset>
            <legend>Links :</legend>
            <div>
              <p>links url en francais (markdown) : </p>
              <textarea
                ref={linkUrl0}
                defaultValue={currentProject?.links?.[0]?.url || ""}
              />
              <p>links url in english (markdown) : </p>
              <textarea
                ref={linkUrl1}
                defaultValue={currentProject?.links?.[1]?.url || ""}
              />
              <p>links url interne en francais (markdown) : </p>
              <textarea
                ref={linkUrl2}
                defaultValue={currentProject?.links?.[2]?.url || ""}
              />
              <p>links url interne in english (markdown) : </p>
              <textarea
                ref={linkUrl3}
                defaultValue={currentProject?.links?.[3]?.url || ""}
              />
            </div>
          </fieldset>

          {/* --- SLIDERS --- */}
          <fieldset className="sliderField">
            <legend>Slider :</legend>
            {sliders.map((projectSlide, index) => (
              <SlideItemCard
                key={projectSlide._id || projectSlide.picture_id || index}
                item={projectSlide}
                index={index}
                total={sliders.length}
                onMoveLeft={(i) => moveItem(sliders, setSliders, i, i - 1)}
                onMoveRight={(i) => moveItem(sliders, setSliders, i, i + 1)}
                onUpdateField={(i, field, val) =>
                  updateItemField(sliders, setSliders, i, field, val)
                }
                onRemove={(i) => removeItem(sliders, setSliders, i)}
                disabled={isSubmitting || isUploadingMedia}
              />
            ))}

            <div className="sliderAdd">
              <div>
                <p>slider or Content or Video : </p>
                <div className="sliderType">
                  <input
                    type="radio"
                    id="SliderType-Slider"
                    name="SliderType"
                    value="Slider"
                    checked={sliderType === "Slider"}
                    onChange={(e) => setSliderType(e.target.value)}
                  />
                  <label htmlFor="SliderType-Slider">Slider</label>

                  <input
                    type="radio"
                    id="SliderType-Video"
                    name="SliderType"
                    value="Video"
                    className="hidden"
                    checked={sliderType === "Video"}
                    onChange={(e) => setSliderType(e.target.value)}
                  />
                  <label htmlFor="SliderType-Video" className="hidden">
                    Video
                  </label>
                </div>
              </div>

              {sliderType === "Video" ? (
                <div>
                  <p>Video URL :</p>
                  <textarea ref={sliderVideoRef} />
                </div>
              ) : (
                <div>
                  <p>slider picture : </p>
                  <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={(e) => setSliderFile(e.target.files[0] || null)}
                    disabled={isUploadingMedia || isSubmitting}
                  />
                  {sliderPreview && (
                    <img
                      src={sliderPreview}
                      alt="aperçu slider"
                      className="sliderPictureShow"
                    />
                  )}
                  <div>
                    <p>Alt :</p>
                    <textarea ref={sliderAltRef} />
                  </div>
                </div>
              )}

              <div>
                <p>slider content in french : </p>
                <textarea ref={frenchSliderContentRef} />
              </div>
              <div>
                <p>slider content in english : </p>
                <textarea ref={englishSliderContentRef} />
              </div>
              <button
                type="button"
                onClick={handleAddSlider}
                disabled={isUploadingMedia || isSubmitting}
              >
                {isUploadingMedia ? "Uploading..." : "add this slide"}
              </button>
            </div>
          </fieldset>

          {/* --- DETAILS --- */}
          <fieldset className="sliderField">
            <legend>Details :</legend>
            {details.map((projectDetail, index) => (
              <SlideItemCard
                key={projectDetail._id || projectDetail.picture_id || index}
                item={projectDetail}
                index={index}
                total={details.length}
                onMoveLeft={(i) => moveItem(details, setDetails, i, i - 1)}
                onMoveRight={(i) => moveItem(details, setDetails, i, i + 1)}
                onUpdateField={(i, field, val) =>
                  updateItemField(details, setDetails, i, field, val)
                }
                onRemove={(i) => removeItem(details, setDetails, i)}
                disabled={isSubmitting || isUploadingMedia}
              />
            ))}

            <div className="sliderAdd">
              <div>
                <p>Content or Video : </p>
                <div className="sliderType">
                  <input
                    type="radio"
                    id="DetailsType-TextPicture"
                    name="DetailsType"
                    value="TextPicture"
                    checked={detailsType === "TextPicture"}
                    onChange={(e) => setDetailsType(e.target.value)}
                  />
                  <label htmlFor="DetailsType-TextPicture">Text&picture</label>

                  <input
                    type="radio"
                    id="DetailsType-Video"
                    name="DetailsType"
                    value="Video"
                    checked={detailsType === "Video"}
                    onChange={(e) => setDetailsType(e.target.value)}
                  />
                  <label htmlFor="DetailsType-Video">Video</label>
                </div>
              </div>

              {detailsType === "Video" ? (
                <div>
                  <p>Video URL :</p>
                  <textarea ref={detailsVideoRef} />
                </div>
              ) : (
                <div>
                  <p>details picture : </p>
                  <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={(e) => setDetailsFile(e.target.files[0] || null)}
                    disabled={isUploadingMedia || isSubmitting}
                  />
                  {detailsPreview && (
                    <img
                      src={detailsPreview}
                      alt="aperçu detail"
                      className="sliderPictureShow"
                    />
                  )}
                  <div>
                    <p>Alt :</p>
                    <textarea ref={detailsAltRef} />
                  </div>
                </div>
              )}

              <div>
                <p>content in french : </p>
                <textarea ref={frenchDetailsContentRef} />
              </div>
              <div>
                <p>content in english : </p>
                <textarea ref={englishDetailsContentRef} />
              </div>
              <button
                type="button"
                onClick={handleAddDetail}
                disabled={isUploadingMedia || isSubmitting}
              >
                {isUploadingMedia ? "Uploading..." : "add this slide"}
              </button>
            </div>
          </fieldset>

          {/* --- CATEGORY --- */}
          <div>
            <fieldset>
              <legend>category :</legend>
              {CATEGORIES.map((cat) => (
                <div key={cat}>
                  <input
                    className="Categories"
                    type="radio"
                    name="category"
                    id={`category-${cat}`}
                    value={cat}
                    checked={category === cat}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                  <label htmlFor={`category-${cat}`}>{cat}</label>
                </div>
              ))}
            </fieldset>
          </div>

          {/* --- SKILLS --- */}
          <div>
            <fieldset>
              <legend>skills :</legend>
              {skillsList.map((skill) => {
                const isChecked = selectedSkills.some(
                  (sk) => sk.id === skill._id || sk.name === skill.french_title,
                );
                return (
                  <div key={skill._id}>
                    <input
                      className="Skills"
                      type="checkbox"
                      id={`skill-${skill._id}`}
                      checked={isChecked}
                      onChange={() =>
                        toggleSelection(selectedSkills, setSelectedSkills, {
                          id: skill._id,
                          name: skill.french_title,
                        })
                      }
                    />
                    <label htmlFor={`skill-${skill._id}`}>
                      {skill.french_title}
                    </label>
                  </div>
                );
              })}
            </fieldset>
          </div>

          {/* --- TOOLS --- */}
          <div>
            {[
              { legend: "Design tools :", items: designTools },
              { legend: "Front-end tools :", items: frontTools },
              { legend: "Back-end tools :", items: backTools },
            ].map((group) => (
              <fieldset key={group.legend}>
                <legend>{group.legend}</legend>
                {group.items.map((tool) => {
                  const isChecked = selectedTools.some(
                    (tl) => tl.id === tool._id || tl.name === tool.title,
                  );
                  return (
                    <div key={tool._id}>
                      <input
                        className="Tools"
                        type="checkbox"
                        id={`tool-${tool._id}`}
                        checked={isChecked}
                        onChange={() =>
                          toggleSelection(selectedTools, setSelectedTools, {
                            id: tool._id,
                            name: tool.title,
                          })
                        }
                      />
                      <label htmlFor={`tool-${tool._id}`}>{tool.title}</label>
                    </div>
                  );
                })}
              </fieldset>
            ))}
          </div>

          <button type="submit" disabled={isSubmitting || isUploadingMedia}>
            {isSubmitting ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            onClick={cancelProject}
            disabled={isSubmitting || isUploadingMedia}
          >
            Cancel
          </button>
        </form>
      </fieldset>
    </div>
  );
}

export default PostProject;
