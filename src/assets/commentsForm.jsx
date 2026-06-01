import { useState } from "react";
import { useFormik } from "formik";

const validate = values => {
    const errors = {};

    if (!values.username) {
        errors.username = "Required";
    }

    return errors;
}; // <-- missing closing brace was here

export default function CommentForm({ addNewComment }) {

    const formik = useFormik({
        initialValues: {
            username: "",
            remarks: "",
            rating: 5,
        },

        validate,

        onSubmit: values => {
            addNewComment(values);

            formik.resetForm();
        },
    });

    return (
        <div>
            <h4>Give a Feedback</h4>

            <form onSubmit={formik.handleSubmit}>

                <label htmlFor="username">Username</label>

                <input
                    placeholder="username"
                    type="text"
                    onChange={formik.handleChange}
                    value={formik.values.username}
                    id="username"
                    name="username"
                />

                {formik.errors.username ? (
                    <p style={{ color: "red" }}>
                        {formik.errors.username}
                    </p>
                ) : null}

                <br /><br />

                <label htmlFor="remarks">Remarks</label>

                <textarea
                    placeholder="add remarks"
                    value={formik.values.remarks}
                    onChange={formik.handleChange}
                    id="remarks"
                    name="remarks"
                />

                <br />

                <label htmlFor="rating">Ratings</label>

                <input
                    placeholder="rating"
                    type="number"
                    min={1}
                    max={5}
                    value={formik.values.rating}
                    onChange={formik.handleChange}
                    id="rating"
                    name="rating"
                />

                <br />

                <button type="submit">
                    Add Comment
                </button>

            </form>
        </div>
    );
}