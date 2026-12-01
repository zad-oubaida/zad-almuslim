/* Unified responsive navigation and dropdown handler. */
(function () {
  'use strict';

  var menus = [
    { button: 'mobileMenuBtn', links: 'navLinks' },
    { button: 'mn', links: 'nv' },
    { button: 'menu', links: 'links' },
    { button: 'searchMenuBtn', links: 'siteNav' }
  ];

  function closeDropdowns(root) {
    if (!root || !root.querySelectorAll) return;
    var groups = Array.prototype.slice.call(root.querySelectorAll('.dropdown'));
    if (root.matches && root.matches('.dropdown')) groups.unshift(root);
    groups.forEach(function (dropdown) {
      dropdown.classList.remove('open');
      var trigger = dropdown.querySelector('.dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  function closeAll() {
    menus.forEach(function (item) {
      var button = document.getElementById(item.button);
      var links = document.getElementById(item.links);
      if (!button || !links) return;
      links.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
    });
    closeDropdowns(document);
  }

  function dropdownScope(dropdown) {
    return dropdown.closest('#navLinks') ||
      dropdown.closest('#nv') ||
      dropdown.closest('#links') ||
      dropdown.closest('#siteNav') ||
      dropdown.closest('.side') ||
      dropdown.parentElement;
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest && event.target.closest('.dropdown-trigger');
    if (trigger) {
      var dropdown = trigger.closest('.dropdown');
      if (dropdown) {
        var scope = dropdownScope(dropdown);
        var open = !dropdown.classList.contains('open');
        closeDropdowns(scope);
        if (open) {
          dropdown.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
        event.preventDefault();
        event.stopPropagation();
        return;
      }
    }

    var dropdownLink = event.target.closest && event.target.closest('.dropdown-content a');
    if (dropdownLink) {
      var parentDropdown = dropdownLink.closest('.dropdown');
      if (parentDropdown) closeDropdowns(parentDropdown);
    } else if (!(event.target.closest && event.target.closest('.dropdown'))) {
      closeDropdowns(document);
    }

    var clickedMenu = null;
    menus.forEach(function (item) {
      if (clickedMenu) return;
      if (event.target.closest && event.target.closest('#' + item.button)) {
        clickedMenu = item;
      }
    });

    if (clickedMenu) {
      var button = document.getElementById(clickedMenu.button);
      var links = document.getElementById(clickedMenu.links);
      if (!button || !links) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      var menuOpen = !links.classList.contains('open');
      closeAll();
      if (menuOpen) {
        links.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
      }
      return;
    }

    menus.forEach(function (item) {
      var button = document.getElementById(item.button);
      var links = document.getElementById(item.links);
      if (!button || !links) return;

      if (links.contains(event.target)) {
        if (event.target.closest && event.target.closest('a')) {
          links.classList.remove('open');
          button.setAttribute('aria-expanded', 'false');
        }
      } else {
        links.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
      }
    });
  }, true);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeAll();
  });
})();