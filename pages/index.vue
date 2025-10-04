<script setup>
const { t } = useI18n();
import { ref } from "vue";
import { zodResolver } from "@primevue/forms/resolvers/zod";
import { useToast } from "primevue/usetoast";
import { z } from "zod";

const countries = ref([
  { name: "Argentina", code: "AR" },
  { name: "Australia", code: "AU" },
  { name: "Brazil", code: "BR" },
  { name: "Canada", code: "CA" },
  { name: "Chile", code: "CL" },
  { name: "China", code: "CN" },
  { name: "Colombia", code: "CO" },
  { name: "France", code: "FR" },
  { name: "Germany", code: "DE" },
  { name: "India", code: "IN" },
  { name: "Italy", code: "IT" },
  { name: "Japan", code: "JP" },
  { name: "Mexico", code: "MX" },
  { name: "Netherlands", code: "NL" },
  { name: "Peru", code: "PE" },
  { name: "Portugal", code: "PT" },
  { name: "Spain", code: "ES" },
  { name: "United Kingdom", code: "GB" },
  { name: "United States", code: "US" },
  { name: "Venezuela", code: "VE" },
]);

const initialValues = ref({
  country: { name: "" },
});

const resolver = ref(
  zodResolver(
    z.object({
      country: z.union([
        z.object({
          name: z.string().min(1, "Country is required."),
        }),
        z.any().refine((val) => false, { message: "Country is required." }),
      ]),
    })
  )
);

const filteredCountries = ref();
const toast = useToast();

const search = (event) => {
  setTimeout(() => {
    if (!event.query.trim().length) {
      filteredCountries.value = [...countries.value];
    } else {
      filteredCountries.value = countries.value.filter((country) => {
        return country.name.toLowerCase().startsWith(event.query.toLowerCase());
      });
    }
  }, 250);
};

const onFormSubmit = ({ valid }) => {
  if (valid) {
    toast.add({
      severity: "success",
      summary: "Form is submitted.",
      life: 3000,
    });
  }
};
</script>

<template>
  <div class="card flex justify-center">
    <Form
      v-slot="$form"
      :resolver="resolver"
      :initialValues="initialValues"
      @submit="onFormSubmit"
      class="flex justify-center flex-col gap-4 w-full md:w-56"
    >
      <div class="flex flex-col gap-1">
        <AutoComplete
          name="country.name"
          optionLabel="name"
          :suggestions="filteredCountries"
          @complete="search"
          fluid
        />
        <Message
          v-if="$form.country?.name?.invalid"
          severity="error"
          size="small"
          variant="simple"
          >{{ $form.country.name.error?.message }}</Message
        >
      </div>
      <Button
        type="submit"
        severity="secondary"
        :label="t('creationTable.button')"
      />
    </Form>
    <Toast />
  </div>
</template>
