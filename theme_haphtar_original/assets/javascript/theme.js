;(function ($, w) {
	'use strict';
	if (!w.jQuery) {
		throw 'IdeaApp: jQuery not found';
	}
	w.IdeaTheme = {

		init: function () {
			IdeaTheme.navigationMenu.init();
			IdeaTheme.cart.init();
			this.eventListener();
			this.afterInit();
		},

		afterInit: function () {
			this.cart.updateCartContainer();
			this.initLazyLoad();
			if (this[IdeaApp.helpers.getRouteGroup()] !== undefined) {
				this[IdeaApp.helpers.getRouteGroup()].init();
			}
			this.login.init();
            this.dropBox.init();
            this.bannerTitle();
            this.initAccordion(".filter-menu-group-title");
            this.initAccordion(".filter-menu-category-title", "acActive");
            this.listTab('.standart-list-tab');
            this.initSlider('.discounted-products .products-content');
            this.initSlider('.featured-products .products-content');
            if (IdeaApp.helpers.getRouteGroup() == 'product-list' || IdeaApp.helpers.getRouteGroup() == 'combine-list') {
                this.hasFilterOption();
            }
            if (IdeaApp.helpers.getRouteName() == 'filter') {
                {% if theme.settings.display_showcase_sorting_options %}
                    this.showcaseSorting.init();
                {% endif %}
            }
		},

        hasFilterOption: function(){
            IdeaApp[IdeaApp.helpers.getRouteGroup()].filter.checkFilterMenu = function(){
                if (!IdeaApp.helpers.matchMedia('(max-width: 991px)')) {
                    $('.filter-options-title').parents('#filter-wrapper').removeClass('has-filter-option');
                    return;
                }
                if ($('.filter-menu .filter-menu-groups').length > 0 || $('.horizontal-filter-menu .filter-menu-groups').length > 0) {
                    $('.filter-options-title').parents('#filter-wrapper').addClass('has-filter-option');
                    var selectedItemCount = $('.filter-menu-selected-item').length;
                    if (selectedItemCount > 0) {
                        $('.filter-options-title span').text('(' + selectedItemCount + ')');
                    }
                }
            }
        },

        dropBox: {
            selector: '.dropbox',
            speed: 200,
            activeClass: 'active',
            targetClass: 'dropbox-content',
            closeClass: 'dropbox-close',
            activeBox: null,

            init: function () {
                this.mouseup();
                this.eventListener();
            },

            click: function (element) {
                let self = this,
                target = $('.' + element.data('target'));
                $('body').find('.dropbox-overlay').remove();
                if (element.hasClass(this.activeClass)) {
                    this.reset();
                } else {
                    switch (element.attr('data-mode')) {
                        case 'fade':
                            this.show(target);
                            break;
                        default:
                            this.slideDown(target);
                            break;
                    }
                    this.reset();
                    this.mouseup();
                    this.addClasses(element);
                    this.activeBox = element;
                    if (element.data('close')) {
                        target.append('<div class="' + self.closeClass + '" />');
                    }
                    if (element.data('overlay')) {
                        $('body').append('<div class="dropbox-overlay" />');
                        $('.dropbox-overlay').show();
                    }
                }
            },

            mouseup: function () {
                var self = this;
                $(document).bind('mouseup tap', function (e) {
                    if (!$('.' + self.targetClass).is(e.target) && $('.' + self.targetClass).has(e.target).length == 0 && !$(self.selector).is(e.target) && !$(self.selector).find('*').is(e.target)) {
                        self.reset();
                    }
                });
            },

            addClasses: function (element) {
                $(this.selector).removeClass(this.activeClass);
                $('body').addClass(element.data('target') + '-active');
                element.addClass(this.activeClass);
            },

            show: function (element) {
                element.stop(true, true).fadeIn(100);
            },

            hide: function (element) {
                element.stop(true).fadeOut(100);
            },

            slideDown: function (element) {
                element.stop(true, true).slideDown(100);
            },

            slideUp: function (element) {
                element.stop(true).slideUp(100);
            },

            reset: function () {
                if (this.activeBox) {
                    var target = this.activeBox.data('target');
                    switch (this.activeBox.data('mode')) {
                        case 'fade':
                            this.hide($('.' + target));
                            break;
                        default:
                            this.slideUp($('.' + target));
                            break;
                    }
                    $('body').removeClass(target + '-active');
                    this.activeBox = null;
                }
                $(this.selector).removeClass(this.activeClass);
                $('.dropbox-overlay').hide();
                $(document).unbind('mouseup');
            },

            eventListener: function () {
                var self = this;
                $(document).on('click tap', self.selector, function () {
                    self.click($(this));
                    if ($(this).parents('.showcase').length > 0) {
                        $(this).parents('.showcase').find('.showcase-variant-single-group-parent').parents('.showcase-variant-content').addClass('variant-loading');
                        IdeaTheme.variant.firstVariantClickControl($(this));
                    }
                });
                $(document).on('click tap', '.' + self.closeClass, function () {
                    self.reset();
                });
            }
        },

        initAccordion: function (element, status) {
            if (status == "acActive") {
                $(element).parent().addClass('active');
            } else {
                $(element).next().slideUp();
            }
            $(element).each(function(){
                var accordionTitle = $(this);
                accordionTitle.click(function(){
                    if(accordionTitle.parent().hasClass("active")) {
                        accordionTitle.next().slideUp();
                        accordionTitle.parent().removeClass('active');
                    } else {
                        accordionTitle.next().slideDown();
                        accordionTitle.parent().addClass('active');
                    }
                });
            });
        },

        listTab: function(element) {
            var self = this;
            IdeaApp.plugins.tab(element, function(){}, function(){}, function(){
                if (window.matchMedia("(max-width: 991px)").matches) {
                    $(this).parent().toggleClass('open');
                }
            });
        },
        
        initSlider: function (element) {
            if ($(element).length == 0) {
                return;
            }
            $(element).slick({
                autoplay: true,
                autoplaySpeed: 6000,
                arrows: true,
                dots: false,
                infinite: false,
                speed: 300,
                slidesToShow: 4,
                slidesToScroll: 4,
                prevArrow: `
                    <button type="button" class="slick-prev" aria-label="Previous">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M17.0303 2.46967C17.3232 2.76256 17.3232 3.23744 17.0303 3.53033L8.56066 12L17.0303 20.4697C17.3232 20.7626 17.3232 21.2374 17.0303 21.5303C16.7374 21.8232 16.2626 21.8232 15.9697 21.5303L6.96967 12.5303C6.67678 12.2374 6.67678 11.7626 6.96967 11.4697L15.9697 2.46967C16.2626 2.17678 16.7374 2.17678 17.0303 2.46967Z" fill="#202020"/>
                        </svg>
                    </button>
                `,
                nextArrow: `
                    <button type="button" class="slick-next" aria-label="Next">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M6.96967 2.46967C7.26256 2.17678 7.73744 2.17678 8.03033 2.46967L17.0303 11.4697C17.3232 11.7626 17.3232 12.2374 17.0303 12.5303L8.03033 21.5303C7.73744 21.8232 7.26256 21.8232 6.96967 21.5303C6.67678 21.2374 6.67678 20.7626 6.96967 20.4697L15.4393 12L6.96967 3.53033C6.67678 3.23744 6.67678 2.76256 6.96967 2.46967Z" fill="#202020"/>
                        </svg>
                    </button>
                `,
                responsive: [
                    {
                        breakpoint: 1199,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            arrows: false,
                            dots: true
                        }
                    },
                    {
                        breakpoint: 767,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 2,
                            arrows: false,
                            dots: true
                        }
                    },
                    {
                        breakpoint: 575,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 2,
                            arrows: false,
                            dots: true
                        }
                    }
                ]
            });
            $(element).on('afterChange', function(event, slick, currentSlide){
                if((slick.$slides.length - slick.options.slidesToShow) <= currentSlide){
                    $(element).slick('slickPause');
                    setTimeout(function(){
                        $(element).slick('slickGoTo',0);
                        $(element).slick('slickPlay');
                    }, $(element).slick('slickGetOption', 'autoplaySpeed'));
                }
            });
        },
		
		bannerTitle: function() {
			$('[data-selector="banner-title"] .banner').each(function() {
				if($(this).find('.banner-title-img').length > 0) {
					return;
				}
				var elementImg = $(this).find('img');
				elementImg.wrap('<div class="banner-title-img"></div>');
				elementImg.parent().after('<div class="banner-title-text">'+ elementImg.attr('alt') +'</div>');
			});
		},

		scrollTop: function () {
			$("html, body").animate({scrollTop: 0}, 400);
		},

		scrollToggle: function (element) {
			if (element.scrollTop() > 200) {
				$("#scroll-top").stop().fadeIn();
			} else {
				$("#scroll-top").stop().fadeOut();
			}
        },

        showcaseSorting: {
            init: function() {
                if (!document.querySelector('.showcase-container')) {
                    return;
                }
                this.mediaQueryList = window.matchMedia('(max-width: 991px)');
                this.handleMediaChange(this.mediaQueryList);
                this.mediaQueryList.addListener(this.handleMediaChange.bind(this));
                window.addEventListener('resize', this.handleResize.bind(this));
            },

            handleMediaChange: function(event) {
                if (event.matches) {
                    this.mobileShowcaseSorting.init();
                } else {
                    this.applyShowcaseSorting();
                }
            },

            handleResize: function() {
                const isMobile = this.mediaQueryList.matches;
                if (isMobile) {
                    this.mobileShowcaseSorting.init();
                } else {
                    this.applyShowcaseSorting();
                }
            },

            applyShowcaseSorting: function(){
                const self = this;
                const showcaseContainer = document.querySelector('.showcase-container');
                const sortingButtons = document.querySelectorAll('.filter-order-button span');
                self.applyLocalStorage(showcaseContainer, sortingButtons);
                sortingButtons.forEach(button => {
                    button.addEventListener("click", function() {
                        self.setActiveClass(button, sortingButtons);
                        const sortingType = button.getAttribute('data-selector');
                        showcaseContainer.className = 'showcase-container';
                        showcaseContainer.classList.add(`${sortingType}`);
                        self.setLocalStorage(sortingType);
                    });
                });
            },

            setActiveClass: function(clickedButton, sortingButtons){
                sortingButtons.forEach(button => {
                    button.classList.remove('active');
                });
                clickedButton.classList.add('active');
            },

            setLocalStorage: function(sortingType){
                localStorage.setItem('showcaseSortingType', sortingType);
            },

            applyLocalStorage: function(showcaseContainer, sortingButtons){
                const savedSortingType = localStorage.getItem('showcaseSortingType');
                if (savedSortingType) {
                    showcaseContainer.className = 'showcase-container';
                    showcaseContainer.classList.add(savedSortingType);
                    sortingButtons.forEach(button => {
                        if (button.getAttribute('data-selector') === savedSortingType) {
                            button.classList.add('active');
                        } else {
                            button.classList.remove('active');
                        }
                    });
                }
            },

            mobileShowcaseSorting: {
                init: function(){
                    this.applyShowcaseSortingOnMobile();
                },

                applyShowcaseSortingOnMobile: function(){
                    const self = this;
                    const showcaseContainer = document.querySelector('.showcase-container');
                    const sortingButtons = document.querySelectorAll('.mobile-filter-order-button span');
                    self.applyLocalStorageOnMobile(showcaseContainer, sortingButtons);
                    sortingButtons.forEach(button => {
                        button.addEventListener("click", function() {
                            self.setActiveClassOnMobile(button, sortingButtons);
                            const sortingType = button.getAttribute('data-selector');
                            showcaseContainer.className = 'showcase-container';
                            showcaseContainer.classList.add(`${sortingType}`);
                            self.setLocalStorageOnMobile(sortingType);
                        });
                    });
                },
    
                setActiveClassOnMobile: function(clickedButton, sortingButtons){
                    sortingButtons.forEach(button => {
                        button.classList.remove('active');
                    });
                    clickedButton.classList.add('active');
                },
    
                setLocalStorageOnMobile: function(sortingType){
                    localStorage.setItem('mobileShowcaseSortingType', sortingType);
                },
    
                applyLocalStorageOnMobile: function(showcaseContainer, sortingButtons){
                    const savedSortingType = localStorage.getItem('mobileShowcaseSortingType');
                    if (savedSortingType) {
                        showcaseContainer.className = 'showcase-container';
                        showcaseContainer.classList.add(savedSortingType);
                        sortingButtons.forEach(button => {
                            if (button.getAttribute('data-selector') === savedSortingType) {
                                button.classList.add('active');
                            } else {
                                button.classList.remove('active');
                            }
                        });
                    }
                }
            }
        },
		
		login: {
			init: function () {
				this.eventListener();
				this.validateLoginForm();
			},

			validateLoginForm: function () {
				var form = '[data-selector="login-panel"]';
				$(form).validate({
					errorElement: "div",
					validClass: 'validate',
					errorClass: 'validate-error',
					rules: {
						email: {
							required: true,
							email: true,
							maxlength: 255
						},
						pass: {
							required: true,
							minlength: 2,
							maxlength: 255
						},
					},
					messages: {
						email: {
							required: "{{ theme.settings.login_form_please }} " + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="email"]', 'placeholder') + " {{ theme.settings.login_form_enter }}.",
							email: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="email"]', 'placeholder') + " {{ theme.settings.login_form_format }}.",
							maxlength: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="email"]', 'placeholder') + " {{ theme.settings.login_form_maxlenght_255 }}."
						},
						pass: {
							required: "{{ theme.settings.login_form_please }} " + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="pass"]', 'placeholder') + " {{ theme.settings.login_form_enter }}.",
							minlength: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="pass"]', 'placeholder') + " {{ theme.settings.login_form_minlenght_2 }}.",
							maxlength: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="pass"]', 'placeholder') + " {{ theme.settings.login_form_maxlenght_255 }}."
						}
					},
					errorPlacement: function (error, element) {
						element.parents('.user-menu-input').append(error);
					}
				});

				$.validator.addMethod('email', function (email) {
					return IdeaApp.helpers.checkEmail(email);
				});
			},

			eventListener: function () {
				$(document).on('click', '[data-selector="login-panel-button"]', function () {
					var memberLoginForm = $('[data-selector="login-panel"]');
					if (memberLoginForm.valid()) {
						$(this).addClass('btn-loading');
					}
				});
			}
		},

		cart: {
            errorLimitMessage: '{{ theme.settings.cart_limit_error_message }}',
        
            init: function () {
                this.updateCartContainer();
                this.overrideListeners();
                this.eventListener();
            },
        
            updateCartContainer: function () {
                this.cartContent();
                $('[data-selector="cart-item-count"]').html(IdeaCart.itemCount);
                $('[data-selector="cart-total-price"]').html(IdeaApp.helpers.formatMoney(IdeaCart.totalPrice) + ' ' + mainCurrency);
            },
            
            cartItemDelete: function(element) {
                IdeaCart.deleteItem(element, element.attr('data-id'));
            },
        
            cartContent: function () {
                const items = IdeaCart.items;
                const output = items.length > 0
                ? `
                    <div class="cart-content-inside">
                        <div class="cart-content-top">
                            <div class="cart-content-title">
                                <span>{{ theme.settings.cart_popup_title }}</span>
                                <div class="cart-all-delete" data-selector="cart-all-delete">{{ theme.settings.cart_popup_all_delete }}</div>
                            </div>
                            <div class="cart-content-sub-title">
                                {{ theme.settings.cart_popup_subtitle_1 }} <span>${IdeaCart.itemCount} {{ theme.settings.cart_popup_subtitle_2 }}</span> {{ theme.settings.cart_popup_subtitle_3 }}.
                            </div>
                        </div>
                        <div class="cart-content-middle">
                            <div class="cart-list">
                                ${items.map(item => {
                                    const imageUrl = item.product.imageUrl;
                                    const imageDivClass = imageUrl ? "cart-list-item-image" : "cart-list-item-image no-picture";
                                    const imageSrc = imageUrl ? imageUrl : "{{ themeAsset(theme.settings.nopic_image) }}";
                                    return `
                                        <div class="cart-list-item">
                                            <div class="${imageDivClass}{% if theme.settings.display_image_cover %} image-cover{% endif %}">
                                                <a href="${item.product.url}">
                                                    <img src="${imageSrc}" />
                                                </a>
                                            </div>
                                            <div class="cart-list-item-content">
                                                ${item.product.brandName ? `
                                                    <div class="cart-list-item-brand">
                                                        <a href="${item.product.brandUrl}">${item.product.brandName}</a>
                                                    </div>
                                                ` : ''}
                                                <div class="cart-list-item-title">
                                                    <a href="${item.product.url}">${item.product.fullName}</a>
                                                </div>
                                                <div class="cart-list-item-price">
                                                    <span>${item.quantity}</span>
                                                    <span>${item.product.stockType}</span>
                                                    <span>-</span>
                                                    <strong>${IdeaApp.helpers.formatMoney(item.price)}</strong>
                                                    <strong>${mainCurrency}</strong>
                                                </div>
                                                <div class="cart-qty-and-delete">
                                                    <div class="cart-qty${item.product.stockAmount == 1 ? ' cart-qty-disabled' : ''}" data-selector="cart-qty-wrapper">
                                                        <a href="javascript:void(0)" class="cart-qty-minus" data-selector="cart-decrease-qty" aria-label="Decrease Quantity">
                                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <rect x="4.5" y="9.25" width="11" height="1.5" rx="0.75" fill="#470F00"/>
                                                            </svg>  
                                                        </a>
                                                        <input type="text" data-selector="cart-qty" data-product-id="${item.product.id}" data-id="${item.id}" data-quantity="${item.quantity}" data-stocktype="${item.product.stockType}" data-stockamount="${item.product.stockAmount}" value="${item.quantity}" aria-label="Quantity" autocomplete="off" disabled>
                                                        <a href="javascript:void(0)" class="cart-qty-plus" data-selector="cart-increase-qty" aria-label="Increase Quantity">
                                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M9.25 14.75C9.25 15.1642 9.58579 15.5 10 15.5C10.4142 15.5 10.75 15.1642 10.75 14.75V11H14.75C15.1642 11 15.5 10.6642 15.5 10.25C15.5 9.83579 15.1642 9.5 14.75 9.5H10.75V5.25C10.75 4.83579 10.4142 4.5 10 4.5C9.58579 4.5 9.25 4.83579 9.25 5.25V9.5H5.25C4.83579 9.5 4.5 9.83579 4.5 10.25C4.5 10.6642 4.83579 11 5.25 11H9.25V14.75Z" fill="#470F00"/>
                                                            </svg>
                                                        </a>
                                                    </div>
                                                    {% if theme.settings.cart_delete_check %}
                                                        <a href="javascript:void(0);" class="cart-list-item-delete" data-product-id="${item.product.id}" data-id="${item.id}" data-toggle="modal" data-target="#modal-cart-delete-${item.product.id}" data-backdrop="false">
                                                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.3931 8.37755C12.5068 8.26387 12.6609 8.2 12.8217 8.2H15.2341C15.3949 8.2 15.5491 8.26387 15.6628 8.37755C15.7765 8.49124 15.8403 8.64543 15.8403 8.80621V9.41241H12.2155V8.80621C12.2155 8.64543 12.2794 8.49124 12.3931 8.37755ZM11.0155 9.41241V8.80621C11.0155 8.32717 11.2058 7.86775 11.5445 7.52903C11.8833 7.1903 12.3427 7 12.8217 7H15.2341C15.7132 7 16.1726 7.1903 16.5113 7.52903C16.85 7.86775 17.0403 8.32717 17.0403 8.80621V9.41241H18.2496H19.4559C19.7872 9.41241 20.0559 9.68104 20.0559 10.0124C20.0559 10.3438 19.7872 10.6124 19.4559 10.6124H18.8496V18.4559C18.8496 18.9349 18.6594 19.3943 18.3206 19.733C17.9819 20.0718 17.5225 20.2621 17.0434 20.2621H11.0124C10.5334 20.2621 10.074 20.0718 9.73523 19.733C9.3965 19.3943 9.20621 18.9349 9.20621 18.4559V10.6124H8.6C8.26863 10.6124 8 10.3438 8 10.0124C8 9.68104 8.26863 9.41241 8.6 9.41241H9.80621H11.0155ZM10.4062 10.6124V18.4559C10.4062 18.6166 10.4701 18.7708 10.5838 18.8845C10.6974 18.9982 10.8516 19.0621 11.0124 19.0621H17.0434C17.2042 19.0621 17.3584 18.9982 17.4721 18.8845C17.5858 18.7708 17.6496 18.6166 17.6496 18.4559V10.6124H10.4062ZM12.8217 12.4279C13.1531 12.4279 13.4217 12.6966 13.4217 13.0279V16.6465C13.4217 16.9779 13.1531 17.2465 12.8217 17.2465C12.4904 17.2465 12.2217 16.9779 12.2217 16.6465V13.0279C12.2217 12.6966 12.4904 12.4279 12.8217 12.4279ZM15.8341 13.0279C15.8341 12.6966 15.5655 12.4279 15.2341 12.4279C14.9028 12.4279 14.6341 12.6966 14.6341 13.0279V16.6465C14.6341 16.9779 14.9028 17.2465 15.2341 17.2465C15.5655 17.2465 15.8341 16.9779 15.8341 16.6465V13.0279Z" fill="#110F21"/></svg>
                                                        </a>
                                                        <div class="modal-cart-delete modal fade" id="modal-cart-delete-${item.product.id}" tabindex="-1" role="dialog" aria-labelledby="modal-cart-delete-label" aria-hidden="true">
                                                            <div class="modal-dialog" role="document">
                                                                <div class="modal-content">
                                                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                                                                    <div class="modal-body">
                                                                        <svg width="52" height="52" viewBox="0 0 52 52" fill="none"><path d="M4.36232 41.1576C4.36394 40.578 4.51664 40.0089 4.80529 39.5065L23.1497 8.88192C23.1502 8.88113 23.1506 8.88034 23.1511 8.87956C23.4481 8.39079 23.8659 7.98666 24.3644 7.70606C24.8636 7.425 25.4268 7.27734 25.9997 7.27734C26.5726 7.27734 27.1358 7.425 27.635 7.70606C28.1334 7.98666 28.5512 8.39079 28.8483 8.87956C28.8487 8.88034 28.8492 8.88113 28.8497 8.88192L47.194 39.5064C47.4827 40.0089 47.6354 40.578 47.637 41.1576C47.6387 41.7396 47.4879 42.3119 47.1996 42.8176C46.9114 43.3232 46.4958 43.7446 45.9942 44.0398C45.494 44.3341 44.9257 44.4927 44.3455 44.5H7.65382C7.07362 44.4927 6.50533 44.3341 6.00518 44.0398C5.50355 43.7446 5.08794 43.3232 4.79971 42.8176C4.51149 42.3119 4.36069 41.7396 4.36232 41.1576Z" stroke="#F15E5E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M26 19.5V28.1667" stroke="#F15E5E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M26 36.8334H26.0217" stroke="#F15E5E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
                                                                        <span>{{ theme.settings.cart_delete_title }}</span>
                                                                    </div>
                                                                    <div class="modal-footer"><button type="button" class="btn btn-block cart-button-continue" data-dismiss="modal">{{ theme.settings.cart_delete_negative }}</button><button type="button" class="btn btn-primary" data-dismiss="modal" data-product-id="${item.product.id}" data-id="${item.id}" data-selector="cart-item-delete">{{ theme.settings.cart_delete_positive }}</button></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    {% else %}
                                                        <a href="javascript:void(0);" class="cart-list-item-delete" data-product-id="${item.product.id}" data-id="${item.id}" data-selector="cart-item-delete">
                                                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.3931 8.37755C12.5068 8.26387 12.6609 8.2 12.8217 8.2H15.2341C15.3949 8.2 15.5491 8.26387 15.6628 8.37755C15.7765 8.49124 15.8403 8.64543 15.8403 8.80621V9.41241H12.2155V8.80621C12.2155 8.64543 12.2794 8.49124 12.3931 8.37755ZM11.0155 9.41241V8.80621C11.0155 8.32717 11.2058 7.86775 11.5445 7.52903C11.8833 7.1903 12.3427 7 12.8217 7H15.2341C15.7132 7 16.1726 7.1903 16.5113 7.52903C16.85 7.86775 17.0403 8.32717 17.0403 8.80621V9.41241H18.2496H19.4559C19.7872 9.41241 20.0559 9.68104 20.0559 10.0124C20.0559 10.3438 19.7872 10.6124 19.4559 10.6124H18.8496V18.4559C18.8496 18.9349 18.6594 19.3943 18.3206 19.733C17.9819 20.0718 17.5225 20.2621 17.0434 20.2621H11.0124C10.5334 20.2621 10.074 20.0718 9.73523 19.733C9.3965 19.3943 9.20621 18.9349 9.20621 18.4559V10.6124H8.6C8.26863 10.6124 8 10.3438 8 10.0124C8 9.68104 8.26863 9.41241 8.6 9.41241H9.80621H11.0155ZM10.4062 10.6124V18.4559C10.4062 18.6166 10.4701 18.7708 10.5838 18.8845C10.6974 18.9982 10.8516 19.0621 11.0124 19.0621H17.0434C17.2042 19.0621 17.3584 18.9982 17.4721 18.8845C17.5858 18.7708 17.6496 18.6166 17.6496 18.4559V10.6124H10.4062ZM12.8217 12.4279C13.1531 12.4279 13.4217 12.6966 13.4217 13.0279V16.6465C13.4217 16.9779 13.1531 17.2465 12.8217 17.2465C12.4904 17.2465 12.2217 16.9779 12.2217 16.6465V13.0279C12.2217 12.6966 12.4904 12.4279 12.8217 12.4279ZM15.8341 13.0279C15.8341 12.6966 15.5655 12.4279 15.2341 12.4279C14.9028 12.4279 14.6341 12.6966 14.6341 13.0279V16.6465C14.6341 16.9779 14.9028 17.2465 15.2341 17.2465C15.5655 17.2465 15.8341 16.9779 15.8341 16.6465V13.0279Z" fill="#110F21"/></svg>
                                                        </a>
                                                    {% endif %}
                                                </div>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        <div class="cart-content-bottom">
                            <div class="cart-content-total-price">
                                <span>{{ theme.settings.cart_popup_total_title }}</span>
                                <div>${IdeaApp.helpers.formatMoney(IdeaCart.totalPrice)} ${mainCurrency}</div>
                            </div>
                            <div class="cart-content-button">
                                <a href="${IdeaApp.routing.generate('/sepet')}" class="btn btn-primary btn-block">
                                    {{ theme.settings.cart_popup_buy_button }}
                                </a>
                            </div>
                            <div class="cart-content-button mb-0">
                                <a href="javascript:void(0);" class="btn btn-block cart-button-continue" data-selector="openbox-close">
                                    {{ theme.settings.cart_popup_continue_button }}
                                </a>
                            </div>
                        </div>
                    </div>
                `
                : `
                    <div class="cart-content-empty">
                        <div class="cart-content-title">{{ theme.settings.cart_popup_title }}</div>
                        <div class="cart-content-sub-title">{{ theme.settings.cart_popup_empty_title }}</div>
                        <div class="cart-content-empty-icon">
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M18 4.50003C10.5442 4.50003 4.50002 10.5442 4.50002 18C4.50002 25.4559 10.5442 31.5 18 31.5C25.4559 31.5 31.5 25.4559 31.5 18C31.5 10.5442 25.4559 4.50003 18 4.50003ZM1.50002 18C1.50002 8.88734 8.88732 1.50003 18 1.50003C27.1127 1.50003 34.5 8.88734 34.5 18C34.5 27.1127 27.1127 34.5 18 34.5C8.88732 34.5 1.50002 27.1127 1.50002 18Z" fill="#2E2E2E"/>
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M34.0607 1.93934C34.6464 2.52513 34.6464 3.47487 34.0607 4.06067L4.06066 34.0607C3.47487 34.6464 2.52513 34.6464 1.93933 34.0607C1.35355 33.4749 1.35355 32.5251 1.93933 31.9394L31.9394 1.93934C32.5251 1.35355 33.4749 1.35355 34.0607 1.93934Z" fill="#2E2E2E"/>
                            </svg>
                        </div>
                        <div class="cart-content-button mb-0">
                            <a href="javascript:void(0);" class="btn btn-primary btn-block" data-selector="openbox-close">{{ theme.settings.cart_popup_start_shopping_button }}</a>
                        </div>
                    </div>
                `;
                const cartContent = document.querySelector('[data-selector="cart-content"]');
                if (cartContent) {
                    cartContent.innerHTML = output;
                }
            },
        
            cartUpdatItem: function(element, cartItemId, quantity) {
                var self = this;
                var postUpdate = IdeaCart.listeners.postUpdate;
                IdeaCart.listeners.postUpdate = function(element, response) {
                    postUpdate(element, response);
                    IdeaCart.listeners.postUpdate = postUpdate;
                    element.parents('.cart-qty').removeClass('cart-qty-disabled');
                };
                IdeaCart.updateItem(element, cartItemId, quantity);
            },
        
            cartChangeQuantity: function(qtyElement) {
                this.cartUpdatItem(qtyElement, qtyElement.attr('data-id'), qtyElement.val());
            },
        
            cartIncrease: function(element) {
                var self = this;
                var qtyElement = element.parents('[data-selector="cart-qty-wrapper"]').find('[data-selector="cart-qty"]');
                qtyElement.parents('.cart-qty').addClass('cart-qty-disabled');
                var currentAmount = parseFloat(qtyElement.val());
                var stockAmount = parseFloat(qtyElement.attr("data-stockamount"));
                var isDecimalStockType = IdeaApp.helpers.isDecimalStockType(qtyElement.attr('data-stocktype'));
                var quantity = currentAmount;
                if (stockAmount > currentAmount) {
                    if (isDecimalStockType) {
                        quantity = currentAmount + 0.5
                    } else {
                        quantity = currentAmount + 1
                    }
                    if (isDecimalStockType) {
                        quantity = quantity.toFixed(3)
                    }
                    qtyElement.val(quantity);
                } else if (stockAmount == currentAmount) {
                    IdeaApp.plugins.notification(self.errorLimitMessage, 'warning');
                }
                self.cartChangeQuantity(qtyElement);
            },
        
            cartDecrease: function(element) {
                var self = this;
                var qtyElement = element.parents('[data-selector="cart-qty-wrapper"]').find('[data-selector="cart-qty"]');
                qtyElement.parents('.cart-qty').addClass('cart-qty-disabled');
                var currentAmount = parseFloat(qtyElement.val());
                var isDecimalStockType = IdeaApp.helpers.isDecimalStockType(qtyElement.attr('data-stocktype'));
                var decreaseAmount = isDecimalStockType ? 0.5 : 1;
                var quantity = currentAmount - decreaseAmount;
                if (quantity < decreaseAmount) {
                    quantity = decreaseAmount;
                }
                qtyElement.val(quantity.toFixed(isDecimalStockType ? 3 : 0));
                self.cartChangeQuantity(qtyElement);
            },                    
        
            showCartButtons: function (productId) {
                $('[data-selector="add-to-cart"][data-product-id="' + productId + '"]').each(function () {
                    var context = $(this).attr('data-context');
                    if (context == 'quick') {
                        $(this).attr('href', 'javascript:void(0);').removeAttr('data-disabled');
                    } else {
                        IdeaApp.helpers.enableElement($(this));
                        if (context == 'detail') {
                            $(this).html(`
                                <span>{{ theme.settings.addtocart_button }}</span>
                            `).addClass('add-to-cart-button').removeClass('no-stock-button');
                            $('.quick-order-button').parent().show();
                        }
                    }
                });
            },
        
            hideCartButtons: function (productId) {
                $('[data-selector="add-to-cart"][data-product-id="' + productId + '"]').each(function () {
                    var context = $(this).attr('data-context');
                    if (context == 'quick') {
                        $(this).attr('href', IdeaApp.routing.generate('/sepet')).attr('data-disabled', 'true');
                    } else {
                        IdeaApp.helpers.disableElement($(this));
                        if (context == 'detail') {
                            $(this).html('{{ theme.settings.nostock_button }}').removeClass('add-to-cart-button').addClass('no-stock-button');
                            $('.quick-order-button').parent().hide();
                        }
                    }
                });
            },
        
            showYourCartLabel: function(element, response){
                var self = this;
                const itemStockAmount = response.item.product.stockAmount;
                const itemRealAmount = itemStockAmount - response.item.quantity;
                if (itemRealAmount == 0) {
                    element.toggleClass('add-to-cart-button no-stock-button');
                }
            },
        
            overrideListeners: function () {
                var self = this;
                IdeaCart.listeners.prePersist = function (element) {
                    element.addClass('btn-loading');
                };
        
                IdeaCart.listeners.postPersist = function (element, response) {
                    element.removeClass('btn-loading');
                    if (!response.success) {
                        return;
                    }
                    self.updateCartContainer();
                    if (IdeaCart.validContextList.indexOf(element.attr('data-context')) !== -1) {
                        self.showYourCartLabel(element, response);
                        if (response.item.product.stockAmount <= IdeaCart.helpers.getItemTotalQuantity(response.item.product.id)) {
                            self.hideCartButtons(response.item.product.id);
                        }
                        {% if theme.settings.cart_fancybox %}
                            $.fancybox.open({
                                src: IdeaApp.routing.generate('/sepet-detayi'),
                                type: 'ajax'
                            });
                        {% else %}
                            $("body").append('<div class="shopping-information-cart"><div class="shopping-information-cart-inside"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle cx="26" cy="26" r="25" fill="none"/><path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/></svg>{{ theme.settings.added_to_cart }}</div></div>');
                            setTimeout(function(){
                                $('.shopping-information-cart').fadeOut(200).remove();
                            },2000);
                        {% endif %}
                    }
                };
                IdeaCart.listeners.postUpdate = function (element, response) {
                    if (!response.success) {
                        return;
                    }
                    if (response.item.product.stockAmount <= IdeaCart.helpers.getItemTotalQuantity(response.item.product.id)) {
                        self.hideCartButtons(response.item.product.id);
                    } else {
                        self.showCartButtons(response.item.product.id);
                    }
                    self.updateCartContainer();
                };
        
                IdeaCart.listeners.preRemove = function (element) {
                    element.addClass('btn-loading');
                };
        
                IdeaCart.listeners.postRemove = function (element, response) {
                    element.removeClass('btn-loading');
                    if (!response.success) {
                        return;
                    }
                    self.showCartButtons(element.attr('data-product-id'));
                    self.updateCartContainer();
                };

                IdeaCart.listeners.postFlush = function (element, response) {
                    element.removeClass('btn-loading');
                    if (!response.success) {
                        return;
                    }
                    self.showCartButtons(element.attr('data-product-id'));
                    self.updateCartContainer();
                };
            },
        
            eventListener: function(){
                var self = this;
                $(document).on('click', '[data-selector="cart-increase-qty"]', function() {
                    self.cartIncrease($(this));
                });
                $(document).on('click', '[data-selector="cart-decrease-qty"]', function() {
                    self.cartDecrease($(this));
                });
                $(document).on('click','[data-selector="cart-all-delete"]',function() {
                    IdeaCart.flushCartItems($(this),true);
                    IdeaCart.listeners.postFlush = function () {
                        self.updateCartContainer();
                        location.reload(true);
                    };
                });
            }
        },

		initLazyLoad: function () {
			if (typeof lazyload != 'function') {
				return;
			}
			if ($('.tabbed-midblocks-container').length > 0) {
				$( document ).ajaxComplete(function( event, xhr, settings ) {
					if(settings.url == '/tabli-vitrin'){
						lazyload();
					}
				});
			} else {
				lazyload();
			}
		},
		
		footerMenu: function(element) {
			var parentElement = element.parent();
			var containerElement = element.parents('.footer-menu-container');
			if(parentElement.hasClass('active')) {
				containerElement.find('.footer-menu').removeClass('active');
				parentElement.removeClass('active');
			} else {
				containerElement.find('.footer-menu').removeClass('active');
				parentElement.addClass('active');
			}
		},

        ideaExport: {
            customSelectClass : 'custom-export-select',
        
            init: function() {
                this.getVariables();
                this.buildHtml();
                this.addLanguageCode();
                this.eventListener();
            },
        
            getVariables: function() {
                this.selectedLanguage = exportVariables.selected.language;
                this.selectedCountry = exportVariables.selected.country;
                this.selectedCurrency = exportVariables.selected.currency;
            },
        
            addLanguageCode: function() {
                $('body').addClass(this.selectedLanguage);
            },
        
            buildHtml: function() {
                var output = '<div id="custom-export">';
                output += `
                    <a data-fancybox data-src="#custom-export-content" href="javascript:void(0);">
                        <div>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z" stroke="#ffffff"/>
                                <path d="M19 5C18.0993 5.91556 16.9682 6.65804 15.6853 7.17582C14.4024 7.69361 12.9983 7.97427 11.5708 7.99831C10.1434 8.02236 8.72666 7.78919 7.41924 7.31503C6.11182 6.84088 4.94504 6.13711 4 5.25263" stroke="#ffffff"/>
                                <path d="M19 18C18.1158 17.0762 16.985 16.3265 15.6922 15.8071C14.3995 15.2875 12.9785 15.0117 11.5355 15.0004C10.0926 14.9889 8.6651 15.2421 7.36009 15.741C6.05509 16.2399 4.90637 16.9715 4 17.8811" stroke="#ffffff"/>
                                <path d="M12 2V21" stroke="#ffffff"/>
                                <path d="M21 12H2" stroke="#ffffff"/>
                            </svg>
                        </div>
                        <div>
                            <span class="current-language">${this.selectedLanguage}</span><span> - </span><span class="current-currency">${this.selectedCurrency}</span>
                        </div>
                    </a>
                `;
                output += '<div id="custom-export-content" class="custom-export-content">';
                output += '<div class="custom-export-title">{{ theme.settings.language_options }}</div>';
                output += '<div class="custom-export-select select-language">'+ this.buildLanguages() +'</div>';
                output += '<div class="custom-export-title">{{ theme.settings.currency_options }}</div>';
                output += '<div class="custom-export-select select-currency">'+ this.buildCurrencies() +'</div>';
                output += '</div>';
                output += '</div>';
                if ($('.header-middle-right').length > 0) {
                    $('.header-middle-right').prepend(output);
                }
            },
        
            getSelectedLanguage: function() {
                var languages = exportVariables.languages;
                for (var i in languages) {
                    if(this.selectedLanguage == languages[i].language_code) {
                        var output = '<span class="flag flag-'+ languages[i].country_code +'"></span><span>'+ languages[i].language_name +'</span>';
                        return output;
                    }
                }
            },
        
            buildLanguages: function() {
                var languageList = exportVariables.languages;
                var output = '<a href="javascript:void(0);" class="select-open">'+ this.getSelectedLanguage() +'</a>';
                output += '<div class="select-content">';
                for (var i = 0;i<languageList.length;i++) {
                    output += '<a href="javascript:void(0);" data-language-code="'+ languageList[i].language_code +'" data-language-name="'+ languageList[i].language_name +'"><span class="flag flag-'+ languageList[i].country_code +'"></span><span>'+ languageList[i].language_name +'</span></a>';
                }
                output += '</div>';
                return output;
            },
        
            buildCurrencies: function() {
                var currencyList = new Set(exportVariables.currencies);
                var output = '<a href="javascript:void(0);" class="select-open">'+ this.selectedCurrency +'</a>';
                output += '<div class="select-content">';
                currencyList.forEach(function(currency) {
                    output += '<a href="javascript:void(0);" data-currency="'+ currency +'"><span>'+ currency +'</span></a>';
                });
                output += '</div>';
                return output;
            },
        
            toggleSelect: function(element) {
                var parentElement = element.parents('.' + this.customSelectClass);
                if(parentElement.hasClass('active')) {
                    $('.' + this.customSelectClass + '.active').removeClass('active').find('.select-content').hide();
                } else {
                    $('.' + this.customSelectClass + '.active').removeClass('active').find('.select-content').hide();
                    parentElement.addClass('active').find('.select-content').show();
                }
            },
        
            changeSelect: function(element) {
                var parentElement = element.parents('.' + this.customSelectClass);
                parentElement.find('> a').remove();
                parentElement.prepend(element.clone());
                this.toggleSelect(element);
                if(parentElement.hasClass('select-language')) {
                    IdeaExportApp.changeLanguage(element.attr('data-language-code'));
                    IdeaExportApp.refreshForLanguage(element.attr('data-language-code'));
                } else if (parentElement.hasClass('select-currency')) {
                    IdeaExportApp.changeCurrency(element.attr('data-currency'));
                    IdeaExportApp.refreshPage();
                }
            },
        
            eventListener: function() {
                var self = this;
                $(document).on('click tap', '.' + this.customSelectClass + ' > a', function(event) {
                    self.toggleSelect($(this));
                    event.stopPropagation();
                });
                $(document).on('click tap', '.select-content > a', function() {
                    self.changeSelect($(this));
                });
                $(document).on('click tap', function() {
                    $('.' + self.customSelectClass + '.active').removeClass('active').find('.select-content').hide();
                });
            }
        },

		eventListener: function () {
			var self = this;
			$(document).on('click', '#scroll-top', function () {
				self.scrollTop();
			});
			$(window).scroll(function () {
				self.scrollToggle($(this));
			});
			$(document).on('click tap', '[data-selector="cart-item-delete"]', function() {
				self.cart.cartItemDelete($(this))
			});
			$(document).on('click tap', '[data-selector="openbox-close"]', function() {
				openBox.reset();
			});
			$(document).on('click tap', '.search > a', function() {
				setTimeout(function(){
                    $('.search-content input').focus();
                }, 100);
			});
			$(document).on('click tap', '[data-menu-type="accordion"] .footer-menu-title', function() {
				self.footerMenu($(this));
			});
		}
	}
})(jQuery, window);

$(function () {
    IdeaTheme.init();
});

function ideaExportTranslationBarDecorator() {
    IdeaTheme.ideaExport.init();
}