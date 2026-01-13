<template>
  <div class="hello">
    <h1>Validated Form</h1>

    <Form
      :validation-schema="schema"
      :initial-values="{ email: '', city: '', technology: [], gender: '', password: '' }"
      @submit="onSubmit"
    >

      <!-- Email -->
      <div>
        <label>Email:</label>
        <Field name="email" type="text" placeholder="Enter your Email" />
        <ErrorMessage name="email" style="color:red" />
      </div>
      <br />

      <!-- City -->
    <div>
  <label>City:</label>
  <Field as="select" name="city">
    <option disabled value="">Select City</option>
    <option value="Dhangadhi">Dhangadhi</option>
    <option value="Pokhara">Pokhara</option>
    <option value="Kathmandu">Kathmandu</option>
  </Field>
  <ErrorMessage name="city" style="color:red" />
</div>
<br />


      <!-- Technology -->
      <div>
        <label>Technology:</label><br />
        <Field name="technology" v-slot="{ field, meta }">
          <label>
            <input
              type="checkbox"
              value="Laravel"
              :checked="field.value.includes('Laravel')"
              @change="(e) => {
                if (e.target.checked) field.value.push('Laravel')
                else field.value = field.value.filter(v => v !== 'Laravel')
              }"
            /> Laravel
          </label>
          <label>
            <input
              type="checkbox"
              value="Vue.js"
              :checked="field.value.includes('Vue.js')"
              @change="(e) => {
                if (e.target.checked) field.value.push('Vue.js')
                else field.value = field.value.filter(v => v !== 'Vue.js')
              }"
            /> Vue.js
          </label>
          <span v-if="meta.touched" style="color:red">{{ meta.error }}</span>
        </Field>
      </div>
      <br />

      <!-- Gender -->
      <div>
        <label>Gender:</label><br />
        <Field type="radio" name="gender" value="male" /> Male
        <Field type="radio" name="gender" value="female" /> Female
        <ErrorMessage name="gender" style="color:red" />
      </div>
      <br />

      <!-- Password -->
      <div>
        <label>Password:</label>
        <Field type="password" name="password" placeholder="Enter your Password" />
        <ErrorMessage name="password" style="color:red" />
      </div>
      <br />

      <button type="submit">Login</button>
    </Form>
  </div>
</template>

<script>
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";

export default {
  name: "ValidatedForm",
  components: { Form, Field, ErrorMessage },
  setup() {
    const schema = yup.object({
      email: yup.string().email("Invalid email").required("Email is required"),
      city: yup.string().required("City is required"),
      technology: yup.array().min(1, "Select at least one technology"),
      gender: yup.string().required("Gender is required"),
      password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required")
    });

    const onSubmit = (values) => {
      alert("Form submitted successfully!");
      console.log(values); // All values are valid
    };

    return { schema, onSubmit };
  }
};
</script>
