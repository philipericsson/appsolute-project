<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>



<template>
  <header class="side">
    <div class="mb-3">
      <div class="weather-bar">
        <nav class="navbar navbar-light bg-light justify-content-between">
          <div class="d-flex align-items-center">
            <h3 class="navbar-brand d-inline-block align-top mr-2" href="#">Ithaca</h3>
          </div>
          <img src="../../images/day.svg" class="d-inline-block align-top" alt="">
        </nav>

      </div>

      <div class="mobile-nav">
        <nav class="navbar navbar-expand navbar-dark bg-dark fixed-bottom">
        <ul class="navbar-nav w-100 justify-content-between">
          <li class="nav-item active">
            <b-nav-item RouterLink to="/" class="text-white">Schedule</b-nav-item>
          </li>
          <li class="nav-item">
            <b-nav-item RouterLink to="/resources" class="text-white">Resources</b-nav-item>
          </li>
          <li class="nav-item">
            <b-nav-item RouterLink to="/announcements" class="text-white">Announcements</b-nav-item>
          </li>
          <li class="nav-item">
            <b-nav-item RouterLink to="/reimbursement" class="text-white">Reimbursement</b-nav-item>
          </li>
        </ul>
      </nav>
      </div>

      <!-- <b-navbar toggleable="lg" type="dark" variant="secondary" class="text-white"> -->

      <!-- <b-button v-b-toggle.my-sidebar>Toggle Sidebar</b-button> -->
      <div class="desktop-nav">
        <b-navbar toggleable="lg" type="dark" variant="secondary" class="text-white">
        <!-- <b-navbar toggleable="lg" class="navbar navbar-expand navbar-dark bg-dark"> -->
        <!-- <b-navbar-brand href="#">Menu</b-navbar-brand> -->
        <b-navbar-brand v-b-toggle.nav-collapse class="text-white">Menu</b-navbar-brand>



        <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

        <b-collapse id="nav-collapse" is-nav>
          <b-navbar-nav>
            <!-- <b-nav-item RouterLink to="/">Schedule</b-nav-item>
            <RouterLink to="/">Schedule</RouterLink> -->
            <b-nav-item RouterLink to="/" class="text-white">Schedule</b-nav-item>

            <b-nav-item RouterLink to="/resources" class="text-white">Resources</b-nav-item>

            <b-nav-item RouterLink to="/announcements" class="text-white">Announcements</b-nav-item>

            <b-nav-item RouterLink to="/reimbursement" class="text-white">Reimbursement</b-nav-item>

          </b-navbar-nav>

          <!-- Right aligned nav items -->
          <b-navbar-nav class="ml-auto">
            <b-nav-form>
              <b-form-input size="sm" class="mr-sm-2" placeholder="Search"></b-form-input>
              <b-button size="sm" class="my-2 my-sm-0" type="submit">Search</b-button>
            </b-nav-form>
          </b-navbar-nav>
        </b-collapse>
      </b-navbar>

      </div>
    </div>
    <!-- <b-sidebar id="my-sidebar" title="Sidebar" shadow>
      <div class="px-3 py-2">
        Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis
        in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
      </div>
    </b-sidebar> -->
        <RouterLink to="/">Schedule</RouterLink>
        <RouterLink to="/resources">Resources</RouterLink>
        <RouterLink to="/announcements">Announcements</RouterLink>
        <RouterLink to="/reimbursement">Reimbursement</RouterLink> -->
  </header>

  <RouterView />
</template>

<style>

.mobile-nav{
  display: none;
}

.weather-bar{
  display:none
}

@media (max-width: 767.98px) {
    .desktop-nav {
      display: none;
    }
    .mobile-nav {
      display: block;
    }

    .weather-bar {
      display: block;
      /* margin: 0.5em; */
    }
  }
/* @media (max-width: 767.98px) {
  .desktop-nav {
    display: none;
  }

  .mobile-nav {
    display: block;
  }
}

@media (min-width: 768px) {
  .desktop-nav {
    display: block;
  }

  .mobile-nav {
    display: none;
  }
} */
/* .side {
  display: flex;
}

.side .mb-3 {
  flex: 0 0 auto;
  width: 250px;
}

.side .navbar {
  flex: 1 1 auto;
  flex-direction: column;
  height: 100vh;
} */
</style>
