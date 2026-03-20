import React, { useEffect, useState } from "react";

function UploadFile(props) {
  const { onChange = () => {}, value, className, ...rest } = props;
  const [file, setFile] = useState(null);
  const [renderedImage, setRenderImage] = useState(null);
  const imageReg = /[\/.](jpg|jpeg|png)$/i;

  useEffect(() => {
    setFile(value);
    renderImage(value);
  }, [value]);

  function inputChangeHandler(e) {
    let selectedFile = e.target.files[0];
    onChange(selectedFile);
  }

  function clearInputHandler() {
    onChange(null);
  }

  function renderImage(file) {
    if (file === null) return;
    var reader = new FileReader();
    reader.onloadend = function () {
      let res = reader.result;
      if (file?.name?.match(imageReg)) {
        setRenderImage(res ? res : null);
      } else {
        setRenderImage(null);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="upload-file">
      <input type="file" onChange={inputChangeHandler} {...rest} />
      <div className="upload-file__container">
        {file ? (
          <div className="upload-file__file">
            {/* {renderedImage ? (
              <img src={renderedImage} alt={file && file.name}></img>
            ) : (
              helper.getExtensionIcon(file && file.name)
            )} */}
            <div className="upload-file__file__info">
              {/* <h6 className="h6 mb-0">{file && file.name}</h6> */}
              {/* <small>{file && file.size} B</small> */}
              {/* <small>{file && file.type}</small> */}
            </div>
            <div
              className="upload-file__file__remove"
              onClick={clearInputHandler}
            >
            </div>
          </div>
        ) : (
          <span></span>
        )}
      </div>
    </div>
  );
}

export default UploadFile;